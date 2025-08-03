import { ENDPOINTS } from "@/app/constants";
import { revalidateTag } from "next/cache";
import { ValueOf } from "next/dist/shared/lib/constants";
import { ChangeEvent, Dispatch, KeyboardEvent, SetStateAction } from "react";
import { NamedData, StaffData } from "./types";

export function convertToCSV(arr: Object[]) {
  const headerContent = Object.keys(arr[0]) + "\r\n";
  const headerLength = Object.keys(arr[0]).length;
  const errorLists: String[] = [];
  const dataContent = arr
    .slice(1)
    .map((obj, index) => {
      if (!obj) return;
      const values = Object.values(obj);
      const commaJoined = values.join(",");
      if (values.length !== headerLength) {
        errorLists.push(
          `Columns in row [${index}] has length [${commaJoined.split(",").length}] does not match number of header columns [${headerLength}]`,
        );
      }
      return commaJoined;
    })
    .join("\r\n");

  if (errorLists.length > 0) {
    console.error(errorLists);
    throw new Error(`Found ${errorLists.length} rows with incorrect number of columns in output CSV.`);
  }
  const csvContent = "data:text/csv;charset=utf-8," + headerContent + dataContent;
  return encodeURI(csvContent);
}

export function getRefClinicianName(data: NamedData) {
  return `${data.last_name}, ${data.first_name} ${data.middle_name} ${data.credentials}`;
}

export function getRefClinicianIdName(data: StaffData) {
  return { id: data.id, name: `${data.last_name}, ${data.first_name} ${data.middle_name} ${data.credentials}` };
}

export function getClinicianName(data: NamedData) {
  return `${data.last_name}, ${data.first_name} ${data.credentials}`;
}

export function getInitials(data: NamedData) {
  return ([data.first_name, data.middle_name, data.last_name] as string[])
    .filter((a) => a)
    .map((a) => a.toUpperCase()[0])
    .join("");
}

export function getSubjectSearchName(data: { id: number } & NamedData) {
  return data.id
    ? `${data.id}) ${([data.first_name, data.middle_name, data.last_name] as string[]).filter((a) => a).join(" ")}`
    : "";
}

export function getProtocolSearchName(data: { id: number; title: string }) {
  return ([data.id, data.title] as string[]).filter((a) => a).join(") ");
}

export function getStaffSearchName(data: StaffData) {
  return `${data.id}) ${data.last_name}, ${data.first_name} ${data.middle_name} ${data.credentials}`;
}

export function getNormalizedSubjectName({ first_name = "", middle_name = "", last_name = "" }) {
  return {
    first_name: first_name.trim().toLowerCase(),
    middle_name: middle_name.trim().toLowerCase(),
    last_name: last_name.trim().toLowerCase(),
  };
}

/**
 * Used by special "bool dropdowns" (as opposed to "bool checkboxes")
 * ADRC requested that some Contacts checkboxes be transformed into dropdowns
 * and we needed to map the existing (boolean | null) value into numerical/index
 * values for Dropdown options to map to {0: "No", 1: "Yes", 2: ""}
 * aka ENUM_YES_NO.
 *
 * ADRC requested that the blank option be shown last to incentivize users to
 * select "Yes" or "No" first. Blank being index 2 is a special convention for
 * bool checkboxes.
 *
 * @param data retrieved from backend API (NullBool)
 * @returns mapping {false: 0, true: 1, null: 2}
 */
export function resolveBoolDropdown(data: boolean | null) {
  switch (data) {
    case true:
      return 1;
    case false:
      return 0;
    default:
      return 2;
  }
}

// TODO: replace all one-off instances of getData
// TODO: consolidate similar parts together
export async function getData<Data>(
  endpoint: ValueOf<typeof ENDPOINTS>,
  defaultData: Data,
  params?: Record<string, string>,
) {
  // Prepare URL params
  const paramStr = params ? `?${new URLSearchParams(params)}` : "";
  const url = `${endpoint}${paramStr}`;
  const datalist = [defaultData];

  // async fetch
  // log network errs (next conditional handles return on failure)
  const response = await fetch(url, { cache: "no-cache" }).catch((err) => console.log(err));

  // log no response
  if (!response) {
    console.log(`Failure: No response from ${url}`);
    return datalist;
  }

  // log unsuccessful requests
  if (!response.ok) {
    console.log(`Failed to fetch ${url} w/ status: ${response.status}`);
    return datalist;
  }

  // retrieve entire JSON response
  // (might elaborate on what to do w/ total+offset info later)
  const json: Promise<{
    data: Data[];
    offset: number;
    limit: number;
  }> = await response.json();

  // append data from response and return
  return datalist.concat((await json).data);
}

// TODO: consolidate similar parts together
export async function getDataByID<Data>(
  id: number | string,
  endpoint: ValueOf<typeof ENDPOINTS>,
  defaultData: Data,
  params?: Record<string, string>,
  setIsEnrolled?: React.Dispatch<React.SetStateAction<boolean>>,
) {
  // Prepare ID targetting URL
  const paramStr = params ? `?${new URLSearchParams(params)}` : "";
  const url = `${endpoint}/${id}${paramStr}`;

  // async fetch
  // log network errs (next conditional handles return on failure)
  const response = await fetch(url, { cache: "no-cache" }).catch((err) => console.log(err));

  // log unsuccessful requests
  // return defaultData on failure
  if (!response?.ok) {
    console.log(`Failed to fetch ${url}: ${response?.status}`);
    return [defaultData];
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const json: Promise<{ data: Data[] }> = await response?.json();

  // retrieve data from response
  const data = (await json)?.data;

  // check for empty list (return default otherwise)
  if (!data.length) {
    setIsEnrolled?.(false);
    return [defaultData];
  }

  // return serversideprop (data)
  return data;
}

export function parseChange(
  event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent | React.MouseEvent,
  isLocal = false,
) {
  const { name, value, checked, type } = event.target as HTMLInputElement;
  const newVal = (() => {
    switch (type) {
      case "checkbox":
        return checked;
      case "select-one":
        if (/^\d+$/.test(value)) {
          return Number(value) > 0 ? Number(value) : null;
        }
        switch (value) {
          case "T":
            return 1;
          case "F":
            return 0;
          case "N":
            return null;
          default:
            return String(value);
        }
      case "number":
        return value === "" ? null : Number(value);
      case "radio":
        return Number(value);
      case "date":
        return isLocal ? value : value ? `${value}T00:00` : value;
      default:
        return value;
    }
  })();

  return [name, newVal];
}

export function parseEvent<Data>(
  currData: Data,
  event:
    | React.KeyboardEvent
    | React.FocusEvent
    | React.ChangeEvent
    | React.MouseEvent
    | { labelName: string; value: string | number | string[] },
) {
  if ("labelName" in event && "value" in event) {
    event = event as { labelName: string; value: string | number | string[] };
    return [event.labelName, event.value];
  } else {
    event = event as React.KeyboardEvent | React.FocusEvent | React.ChangeEvent | React.MouseEvent;
  }

  // require "Enter" if Keyboard event
  if (event.type === "keydown" && (event as React.KeyboardEvent).key !== "Enter") {
    return [];
  }

  // require "ctrl+Enter" for textarea elements
  if (
    event.type === "keydown" &&
    (event.target as HTMLInputElement).type === "textarea" &&
    !(event as React.KeyboardEvent).ctrlKey
  ) {
    return [];
  }

  if (event.type === "click") {
    return [1];
  }

  // otherwise, trigger on any Focus (blur) event
  const [name, newVal] = parseChange(event);
  const fieldname = name as keyof Data;

  // require change to target to trigger update
  if (currData[fieldname] === newVal) {
    return [];
  }

  return [fieldname, newVal];
}

// Generate a custom change handler for any input fields
export function generateChangeHandler<Data extends { id: number }>(
  currData: Data,
  dataList: Data[],
  currIndex: number,
  endpoint: ValueOf<typeof ENDPOINTS>,
  handleUniqueFieldUpdates: (data: Data) => void,
  setDataList: Dispatch<SetStateAction<Data[]>>,
  tags?: string[],
): (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => undefined {
  return (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
    const [fieldname, newVal] = parseEvent(currData, event) as [keyof Data, Data[keyof Data]];
    if (!fieldname) {
      return;
    }

    setDataList(
      dataList.map((data, ind) => {
        // modifications only apply to current data (by index)
        if (ind !== currIndex) {
          return data;
        }

        // use spread operator to deep copy, modifying the changed field
        const newData = {
          ...data,
          [fieldname]: newVal,
        };

        // handle any unique field updates (e.g. subject.initial generation)
        handleUniqueFieldUpdates(newData);

        // push changes to db using passed in endpoint's PATCH handler
        fetch(`${endpoint}/${currData.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ [fieldname]: newVal }),
        })
          .catch((err) => console.log(err))
          .then((res) => {
            if (!res?.ok) {
              console.log(`${res?.status} ${res?.statusText} - failed to patch [${String(fieldname)}]: ${newVal}`);
            } else {
              console.log(`${res?.status} ${res?.statusText} - patched [${String(fieldname)}]: ${newVal}`);
            }
            tags?.forEach((tag) => revalidateTag(tag));
          });

        // map to data w/ changes to field + unique field updates (e.g. generated initials)
        return newData;
      }),
    );
  };
}

export function generateSearchHandler<Data extends { id: number }>({
  searchList,
  searchNameResolver,
  setIndex,
}: {
  searchList: Data[];
  searchNameResolver: (data: Data) => string;
  setIndex: Dispatch<SetStateAction<number>>;
}) {
  return (event: KeyboardEvent | ChangeEvent) => {
    // Require "Enter" for KeyboardEvents
    if (event.type === "keydown" && (event as KeyboardEvent).key !== "Enter") return;

    // find index of first match using case-insensitive substring search
    const val = (event.target as HTMLInputElement).value;
    const ind = searchList.findIndex((data) => searchNameResolver(data).toLowerCase().includes(val.toLowerCase()));

    // Require at least one match
    if (ind === -1) return;

    // Require non-blank matches
    if (!val) return;

    // Require EXACT match for ChangeEvent
    if (event.type === "change" && val !== searchNameResolver(searchList[ind])) return;

    // Perform search if not early terminated
    setIndex(ind);

    (event.target as HTMLInputElement).value = "";
  };
}

export function filterObjectEntries<T extends Object>({
  object,
  excludeKeys,
}: {
  object: T;
  excludeKeys: (keyof T)[];
}): Partial<T> {
  const filteredObject = { ...object };
  excludeKeys.forEach((key) => delete filteredObject[key]);
  return filteredObject;
}
