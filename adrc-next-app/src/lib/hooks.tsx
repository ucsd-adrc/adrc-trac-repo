import { ENDPOINTS } from "@/app/constants";
import { ValueOf } from "next/dist/shared/lib/constants";
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getDataByID, parseChange } from "./functions";
import { ComboData, DefaultComboData } from "./types";

/**
 * Custom hook that handles data retrieval and transformation for combo options
 * 
 * @template K - union type of all possible combo table names for page in question
 * @param emptyComboState - initial mapping of all combo tables to default data
 * @returns mapping of combo tables to transformed data after making API call
 */
export function useComboData<K extends string>(
  emptyComboState: Record<K, ComboData[]>
): Record<K, string[]> {
  // memoize the derived comboTableNames (keys)
  const comboTables = useMemo(() => (
    Object.keys(emptyComboState) as K[]
  ), [emptyComboState])

  // maintain state for combo data retrieved from API call
  // maps comboTableNames to their API responses
  const [comboData, setComboData] = useState(emptyComboState)

  // Fetch combo data when the list of comboTables to grab data changes
  // Promise.all executes the async commands in parallel
  // - generate list of fetches to perform
  // - setComboData once all fetches have responses
  useEffect(() => {
    const fetches = comboTables.map(tbl_combo => (
      getDataByID(tbl_combo, ENDPOINTS.combo, DefaultComboData)
    ))

    function handleResponses (responses: ComboData[][]) {
      const newComboData = {} as Record<K, ComboData[]>
      comboTables.forEach((tbl_combo, idx) => {
        newComboData[tbl_combo] = responses[idx]
      })
      setComboData(newComboData)
    }

    Promise.all(fetches).then(handleResponses)
  }, [comboTables])

  // memoize the mapping of responses to values
  const ENUM_COMBOS = useMemo<Record<K, string[]>>(() => {
    const initialMap = {} as Record<K, string[]>

    comboTables.forEach(tbl_combo => {
      initialMap[tbl_combo] = comboData[tbl_combo].map(entry => entry.enum).sort()
    })

    return initialMap
  },[comboData, comboTables])

  return ENUM_COMBOS
}

/**
 * Custom hook that handles data retrieval and storage for ColumnData
 * 
 * @template Data - type of data to be retrieved and handled
 * 
 * @param id - id for which to retrieve data for
 * @param endpoint - API endpoint to make data request to
 * @param defaultData - expected defaultData type to expect from endpoint
 * @param params - additional params to send when making data request
 * @returns states for localData as well as serverData
 * 
 * localData - tracks state of ColumnData within application only
 * serverData - tracks state of ColumnData within the database
 * 
 * Both are needed to keep proper track of ColumnData changes and
 * needed to revert localData or save serverData
 */
export function useColumnData<Data extends {id: number }>(
  id: number,
  endpoint: ValueOf<typeof ENDPOINTS>,
  defaultData: Data,
  params?: Record<string, string>,
): [
  Data[],
  Dispatch<SetStateAction<Data[]>>,
  Data[],
  Dispatch<SetStateAction<Data[]>>
] {
  const [localData, setLocalData] = useState<Data[]>([]);
  const [serverData, setServerData] = useState<Data[]>([]);

  // fetch new data on ID change. 
  // all other dependencies expected to be constant 
  // (kept only to adhere to exhaustive-deps rule)
  useEffect(() => {
    getDataByID<Data>(
      id,
      endpoint,
      defaultData,
      params
    ).then(responseData => {

      // getDataByID returns defaultData if response is empty (useful for form pages)
      // empty results should be displayed as such by tables though
      if (JSON.stringify(responseData) === JSON.stringify([defaultData])) {
        setLocalData([])
        return
      }

      // do a deep copy to ensure states track separate references
      setLocalData(responseData)
      setServerData([...responseData])
    })
  }, [defaultData, endpoint, id, params])

  return [localData, setLocalData, serverData, setServerData]
}

/**
 * Custom hook that handles change events for a form field.
 * 
 * @template Data - The type of data being handled by the hook.
 * @param initialData - The data to initialize Internal data state to.
 * @param endpoint - The endpoint for making API requests.
 * @param callback - callback for any side effects prior to APi call (e.g. unique field updates)
 * @returns Current state of data, a state change handler, and a change event handler.
 */
export function useChangeHandler<Data extends { id: number }>(
  initialData: Data,
  endpoint: ValueOf<typeof ENDPOINTS>,
  callback: (data: Data) => void,
): [
    Data,
    Dispatch<SetStateAction<Data>>,
    (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  ] {
  const [data, setData] = useState(initialData)

  const changeHandler = (
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent
  ) => {
    const [fieldname, newVal] = parseChange(data, event) as [keyof Data, Data[keyof Data]]
    if (!fieldname) {
      return
    }

    // use spread operator to deep copy, modifying the changed field
    const newData = {
      ...data,
      [fieldname]: newVal,
    }

    // run any needed callbacks for side effects prior to API call
    // e.g. handle any unique field updates (e.g. subject.initial generation)
    callback(newData)

    // conditionally generate a POST/PATCH request
    const request = new Request(`${endpoint}/${data.id !== 0 ? data.id : ''}`, {
      method: data.id ? "PATCH" : "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: data.id ? JSON.stringify({ [fieldname]: newVal }) : JSON.stringify(newData)
    })

    // push changes to db using passed in endpoint's PATCH handler
    fetch(request)
      .catch(err => console.error(err))
      .then(res => {
        if (!res?.ok) {
          console.error(`${res?.status ?? 'NO STATUS'} ${res?.statusText ?? 'NO STATUS TEXT'} - failed ${request.method} request [${request.body}]`)
        } else {
          console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`)
        }
      })

    // set state to data w/ changes to field + unique field updates
    setData(newData)
  }

  return [data, setData, changeHandler]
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
): [
    number,
    Dispatch<SetStateAction<number>>
  ] {
  const router = useRouter()
  const searchParams = new URLSearchParams(useSearchParams().toString())
  const [index, setIndex] = useState(initIndex)

  const setIndexState: Dispatch<SetStateAction<number>> = (value: SetStateAction<number>) => {
    const id = dataList[value.valueOf() as number].id
    searchParams.set('id', String(id))
    router.push(`?${searchParams.toString()}`)
    setIndex(value)
  }

  return [index, setIndexState]
}

/**
 * Custom hook for managing tab state, also handling the URL query parameter.
 * 
 * @param defaultTab - The default tab value.
 * @param allowedTabs - An array of allowed tab values.
 * @returns A tuple containing the current tab value and a function to update the tab value.
 */
export function useTabState(
  defaultTab: string,
  allowedTabs: string[],
): [
    string,
    Dispatch<SetStateAction<string>>
  ] {
  const router = useRouter()
  const searchParams = new URLSearchParams(useSearchParams().toString())

  const urlTab = searchParams.get('tab')
  const initialTab = (urlTab && allowedTabs.includes(urlTab)) ? urlTab : defaultTab
  const [tab, setTab] = useState(initialTab)

  const setTabState: Dispatch<SetStateAction<string>> = (value: SetStateAction<string>) => {
    searchParams.set('tab', String(value))
    router.push(`?${searchParams.toString()}`)
    setTab(value)
  }

  return [tab, setTabState]
}