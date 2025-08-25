import { ENDPOINTS } from "@/app/constants";
import { ValueOf } from "next/dist/shared/lib/constants";
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { getDataByID, parseEvent } from "./functions";
import {
  ComboData,
  ComboDataMap,
  ComboEnumMap,
  ComboTableName,
  DefaultComboData,
  DefaultReferredLabCountData,
} from "./types";

/**
 * Custom hook that handles data retrieval and transformation for combo options
 *
 * @param tableNames - combo table names to retrieve data for
 * @returns mapping of combo tables to transformed data after making API call
 */
export function useComboData(tableNames: ComboTableName[], unsorted = false): ComboEnumMap {
  // memoized the derived initial mapping of tablenames to DefaultComboData
  const initData = useMemo(
    () =>
      tableNames.reduce<ComboDataMap>((initMap, tbl_name) => {
        initMap[tbl_name] = [DefaultComboData];
        return initMap;
      }, {} as ComboDataMap),
    [tableNames],
  );

  // maintain state for combo data retrieved from API call
  // maps comboTableNames to their API responses
  const [comboData, setComboData] = useState<ComboDataMap>(initData);

  // Fetch combo data when the list of comboTables to grab data changes
  // Promise.all executes the async commands in parallel
  // - generate list of fetches to perform
  // - setComboData once all fetches have responses
  useEffect(() => {
    const fetches = tableNames.map((tbl_combo) => getDataByID(tbl_combo, ENDPOINTS.combo, DefaultComboData));

    function handleResponses(responses: ComboData[][]) {
      const newComboData = {} as ComboDataMap;
      tableNames.forEach((tbl_combo, idx) => {
        newComboData[tbl_combo] = responses[idx];
      });
      setComboData(newComboData);
    }

    Promise.all(fetches).then(handleResponses);
  }, [tableNames]);

  // memoize the mapping of responses to values
  const ENUM_COMBOS = useMemo<ComboEnumMap>(() => {
    const initialMap = {} as ComboEnumMap;

    tableNames.forEach((tbl_combo) => {
      const comboMapping = comboData[tbl_combo].map((entry) => entry.enum);
      initialMap[tbl_combo] = unsorted ? comboMapping : comboMapping.sort();

      //initialMap[tbl_combo] = comboData[tbl_combo].map(entry => entry.enum).sort()
    });

    return initialMap;
  }, [comboData, tableNames]);

  return ENUM_COMBOS;
}

/**
 * Custom generic hook that handles data retrieval and transformation for combo options
 * with unconventional data type structure
 *
 * @template T custom ComboData type (ComboState, ComboStaffLocation, etc.)
 * @param tableName - combo table name to retrieve data for
 * @param defaultComboData - default data for custom type
 * @param comboMapperCallback - callback for mapping custom data type -> string
 * @param unsorted - optionally opt out of sorting mapped data
 * @returns fetched data, mapped to an enum, and sorted if needed
 */
export function useCustomComboData<T>({
  tableName,
  defaultComboData,
  comboMapperCallback,
  sorted = false,
}: {
  tableName: ComboTableName;
  defaultComboData: T;
  comboMapperCallback: (data: T) => string;
  sorted?: boolean;
}): string[] {
  // maintain state for combo data retrieved from API call
  // - mapped to enum
  // - sorted if needed
  const [comboData, setComboData] = useState<string[]>([]);

  // Fetch combo data async and then setState after response has been received
  useEffect(() => {
    getDataByID(tableName, ENDPOINTS.combo, defaultComboData).then((newComboData) => {
      const comboEnum = newComboData.map(comboMapperCallback);
      setComboData(sorted ? comboEnum.sort() : comboEnum);
    });
  }, [defaultComboData, tableName, comboMapperCallback, sorted]);

  return comboData;
}

/**
 * Custom hook that handles data retrieval for TableData
 *
 * @template Data - type of data to be retrieved and handled
 *
 * @param id - id for which to retrieve data for
 * @param endpoint - API endpoint to make data request to
 * @param defaultData - expected defaultData type to expect from endpoint
 * @param params - additional params to send when making data request
 * @param setLoaded - setter function for a variable that displays loading icon if implemented
 * @returns data
 */
export function useTableData<Data extends { id: number }>(
  id: number,
  endpoint: ValueOf<typeof ENDPOINTS>,
  defaultData: Data,
  params?: Record<string, string>,
  setLoaded?: React.Dispatch<React.SetStateAction<boolean>>,
  fetchTrigger?: boolean,
): Data[] {
  const [data, setData] = useState<Data[]>([]);

  // fetch new data on ID change.
  // all other dependencies expected to be constant
  // (kept only to adhere to exhaustive-deps rule)
  useEffect(() => {
    getDataByID<Data>(id, endpoint, defaultData, params).then((responseData) => {
      // getDataByID returns defaultData if response is empty (useful for form pages)
      // empty results should be displayed as such by tables though
      if (JSON.stringify(responseData) === JSON.stringify([defaultData])) {
        setData([]);
        setLoaded?.(true);
        return;
      }

      // do a deep copy to ensure states track separate references
      setData(responseData);
      setLoaded?.(true);
    });
  }, [defaultData, endpoint, id, params, fetchTrigger, setLoaded]);

  return data;
}

/**
 * Custom hook that handles change events for a form field.
 *
 * @template Data - The type of data being handled by the hook.
 * @param initialData - The data to initialize Internal data state to.
 * @param endpoint - The endpoint for making API requests.
 * @returns Current state of data, a state change handler, and a change event handler.
 */
export function useChangeHandler<Data extends { id: number }>(
  initialData: Data,
  endpoint: ValueOf<typeof ENDPOINTS>,
): [
  Data,
  Dispatch<SetStateAction<Data>>,
  (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent | React.MouseEvent, params?: any) => void,
] {
  const [data, setData] = useState(initialData);

  const changeHandler = (
    event:
      | React.KeyboardEvent
      | React.FocusEvent
      | React.ChangeEvent
      | React.MouseEvent
      | { labelName: string; value: string | number | string[] },
    params?: any,
  ) => {
    const [fieldname, newVal] = parseEvent(data, event) as [keyof Data, Data[keyof Data]];
    if (!fieldname) {
      return;
    }

    // use spread operator to deep copy, modifying the changed field
    const newData =
      params && params.extraField
        ? {
            ...data,
            [fieldname]: newVal,
            [params.extraField]: "extraValue" in params ? params.extraValue : newVal,
          }
        : {
            ...data,
            [fieldname]: newVal,
          };

    // conditionally generate a POST/PATCH request
    const request = new Request(
      `${endpoint}/${data.id !== 0 ? data.id : ""}${params && params.queryBy ? `?queryBy=${params.queryBy}` : ""}`,
      {
        method: data.id ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: data.id
          ? JSON.stringify(
              params && params.extraField
                ? {
                    [fieldname]: newVal,
                    [params.extraField]: "extraValue" in params ? params.extraValue : newVal,
                  }
                : { [fieldname]: newVal },
            )
          : JSON.stringify(newData),
      },
    );

    // push changes to db using passed in endpoint's PATCH handler
    fetch(request)
      .catch((err) => console.error(err))
      .then((res) => {
        if (!res?.ok) {
          console.error(
            `${res?.status ?? "NO STATUS"} ${
              res?.statusText ?? "NO STATUS TEXT"
            } - failed ${request.method} request [${request.body}]`,
          );
        } else {
          console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`);
        }
        return res?.json();
      })
      .then((responseData) =>
        responseData.data
          ? setData({
              ...newData,
              ...(responseData as { data: Data }).data,
            })
          : responseData.id
            ? setData({
                ...newData,
                id: (responseData as { id: number }).id,
              })
            : console.error(`unexpected responseData format: ${JSON.stringify(responseData)}`),
      );
  };

  return [data, setData, changeHandler];
}

/**
 * Custom hook that handles post request for Professional Contacts page and -----.
 *
 * @template Data - The type of data being handled by the hook.
 * @param initialData - The data to initialize Internal data state to.
 * @param endpoint - The endpoint for making API requests.
 * @returns - [data, setData, postHandler]
 */

export function usePostHandler<Data extends { id?: number }>(
  initialData: Data,
  endpoint: string,
): [Data, Dispatch<SetStateAction<Data>>, (apiData: Data) => Promise<any>] {
  const [data, setData] = useState(initialData);

  const postHandler = async (apiData: Data) => {
    try {
      const { id: _, ...datafields } = apiData;

      const request = new Request(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datafields),
      });

      const response = await fetch(request);

      if (!response.ok) {
        console.error(`${response.status} ${response.statusText} - failed ${request.method} request [${request.body}]`);
        return;
      }

      console.log(`${response.status} ${response.statusText} - successful ${request.method} request [${request.body}]`);

      if (response.status === 204 || response.headers.get("content-length") === "0") {
        console.log("No content in response");
        return;
      }

      const responseData = await response.json();

      if (responseData?.id) {
        console.log("Response contains valid ID:", responseData.id);
        setData({
          ...apiData,
          id: (responseData as { id: number }).id,
        });
      } else {
        console.error(`Unexpected responseData format: ${JSON.stringify(responseData)}`);
      }

      return responseData;
    } catch (error) {
      console.error("Error during POST request:", error);
      throw error;
    }
  };

  return [data, setData, postHandler];
}

/**
 * Custom hook that manages the state of an index value and updates the URL query parameter.
 *
 * @template Data - The type of the data object (must contains an `id` property).
 * @param {number} initIndex - The initial index value.
 * @param {Data[]} dataList - The array of data objects. Used to resolve index to an id.
 * @returns {[number, Dispatch<SetStateAction<number>>]} - A tuple containing the current index value and a function to update the index value.
 */
export function useIndexState<Data extends { id: number }>(
  initIndex: number,
  dataList: Data[],
): [number, Dispatch<SetStateAction<number>>] {
  const router = useRouter();
  const [index, setIndex] = useState(initIndex);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const newId = params.get("id");

      // Avoid unnecessary expensive index lookups
      if (dataList[index].id === Number(newId)) {
        return;
      }

      const foundIndex = dataList.findIndex((item) => item.id === Number(newId));
      if (foundIndex === -1) {
        // If no matching ID is found, redirect to landing page
        redirect("/");
      } else if (foundIndex !== index) {
        // Otherwise, jump to the selected id (by index)
        setIndex(foundIndex);
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [dataList, index]);

  const setIndexState: Dispatch<SetStateAction<number>> = (value: SetStateAction<number>) => {
    const params = new URLSearchParams(window.location.search);
    const id = dataList[value.valueOf() as number].id;
    params.set("id", String(id));

    const newUrl = `?${params.toString()}`;
    window.history.pushState({}, "", newUrl);

    router.replace(newUrl, { scroll: false });

    setIndex(value);
  };

  return [index, setIndexState];
}

/**
 * Custom hook for managing tab state, also handling the URL query parameter.
 *
 * @param defaultTab - The default tab value.
 * @param allowedTabs - An array of allowed tab values.
 * @param reloadTab - (Optional) The tab loaded after reload
 * @returns A tuple containing the current tab value and a function to update the tab value.
 */
export function useTabState(
  defaultTab: string,
  allowedTabs: string[],
  reloadTab?: string,
): [string, Dispatch<SetStateAction<string>>] {
  const router = useRouter();
  const searchParams = new URLSearchParams(useSearchParams().toString());

  const urlTab = searchParams.get("tab");
  const initialTab = urlTab && allowedTabs.includes(urlTab) ? urlTab : defaultTab;
  const [tab, setTab] = useState(initialTab);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const newTab = params.get("tab");
      if (!newTab) {
        setTab(defaultTab);
      } else if (allowedTabs.includes(newTab)) {
        setTab(newTab);
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [allowedTabs, defaultTab]);

  const setTabState: Dispatch<SetStateAction<string>> = (value: SetStateAction<string>) => {
    const params = new URLSearchParams(window.location.search);
    params.set("tab", reloadTab ? reloadTab : String(value));

    const newUrl = `?${params.toString()}`;
    window.history.pushState({}, "", newUrl);

    router.replace(newUrl, { scroll: false });

    setTab(value);
  };

  // return [currTab, setCurrTab];
  return [tab, setTabState];
}

/**
 * Helper function to retrieve a list of protocols for which the subject is missing
 * lab records for (if required by the protocol).
 * Used specifically by the Procedures and Protocols Assigned tabs under the
 * Subjects page to populate QA related tooltips.
 *
 * @param subject_id subject id to query by
 */
export function useMissingLabRecordsMap(subject_id: number) {
  // query endpoint for requiredLabRecord data and transform into useful data structure
  const defaultMap = useMemo(
    () => ({
      mri: [] as number[],
      pwv: [] as number[],
      pet_amyloid: [] as number[],
      pet_tau: [] as number[],
      lumbar_puncture: [] as number[],
      skin: [] as number[],
    }),
    [],
  );
  const [missingLabRecordsMap, setMissingLabRecordsMap] = useState(defaultMap);
  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.referred_lab_count, DefaultReferredLabCountData)
      .then((arr) =>
        arr.reduce((acc, { protocol_id, mri_count, pwv_count, amy_count, tau_count, lp_count }) => {
          if (mri_count === 0) {
            acc["mri"].push(protocol_id);
          }
          if (pwv_count === 0) {
            acc["pwv"].push(protocol_id);
          }
          if (amy_count === 0) {
            acc["pet_amyloid"].push(protocol_id);
          }
          if (tau_count === 0) {
            acc["pet_tau"].push(protocol_id);
          }
          if (lp_count === 0) {
            acc["lumbar_puncture"].push(protocol_id);
          }
          return acc;
        }, defaultMap),
      )
      .then((map) => setMissingLabRecordsMap(map));
  }, [defaultMap, subject_id]);

  return missingLabRecordsMap;
}
