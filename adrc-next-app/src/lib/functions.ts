import { ENDPOINTS } from "@/app/constants";
import { NamedData } from "./types";
import { ValueOf } from "next/dist/shared/lib/constants";
import { Dispatch, SetStateAction, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { revalidateTag } from "next/cache";

export function getFullName(data: NamedData) {
  return ([data.first_name, data.middle_name, data.last_name] as string[])
    .filter((a) => a)
    .join(" ");
}

export function getInitials(data: NamedData) {
  return ([data.first_name, data.middle_name, data.last_name] as string[])
    .filter((a) => a)
    .map((a) => a.toUpperCase()[0])
    .join("");
}

// TODO: replace all one-off instances of getData 
// TODO: consolidate similar parts together
export async function getData<Data>(
  endpoint: ValueOf<typeof ENDPOINTS>,
  defaultData: Data,
  params?: Record<string, string>,
) {
  // Prepare URL params
  const paramStr = params ? `?${new URLSearchParams(params)}` : ''
  const url = `${endpoint}${paramStr}`

  // async fetch
  // log network errs (next conditional handles return on failure)
  const response = await fetch(
    url,
    { cache: "no-cache"}
  ).catch(err => console.log(err))

  // log no response
  if (!response) {
    console.log(`Failure: No response from ${url}`)
    return [defaultData]
  }

  // log unsuccessful requests
  if (!response.ok) {
    console.log(`Failed to fetch ${url} w/ status: ${response.status}`)
    return [defaultData]
  }

  // retrieve entire JSON response 
  // (might elaborate on what to do w/ total+offset info later)
  const json: Promise<{
    data: Data[];
    offset: number;
    limit: number;
  }> = await response.json();

  // retrieve data from response
  const dataList = (await json).data;

  // check for empty list (return default otherwise)
  if (!dataList.length) {
    return [defaultData]
  }
  
  // return serverside prop (data)
  return dataList
}

// TODO: consolidate similar parts together
export async function getDataByID<Data>(
  id: number, 
  endpoint: ValueOf<typeof ENDPOINTS>, 
  defaultData: Data,
  params?: Record<string, string>,
) {
  // Prepare ID targetting URL
  const paramStr = params ? `?${new URLSearchParams(params)}` : ''
  const url = `${endpoint}/${id}${paramStr}`

  // async fetch
  // log network errs (next conditional handles return on failure)
  const response = await fetch(
    url,
    { cache: "no-cache"}
  ).catch(err => console.log(err))

  // log unsuccessful requests
  // return defaultData on failure
  if (!response?.ok) {
    console.log(`Failed to fetch ${url}: ${response?.status}`)
    return [defaultData]
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const json: Promise<{ data: Data[] }> = await response?.json()

  // retrieve data from response
  const data = (await json)?.data

  // check for empty list (return default otherwise)
  if (!data.length) {
    return [defaultData]
  }

  // return serversideprop (data)
  return data
}

function parseChange<Data extends { id: number }>(
  currData: Data,
  event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent,
) {
    // require "Enter" if Keyboard event
    if (event.type === 'keydown' && (event as React.KeyboardEvent).key !== 'Enter') {
      return []
    }

    // require "ctrl+Enter" for textarea elements
    if (event.type === 'keydown' && (event.target as HTMLInputElement).type === 'textarea' && !(event as React.KeyboardEvent).ctrlKey) {
      return []
    }

    // otherwise, trigger on any Focus (blur) event
    const { name, value, checked, type } = (event.target as HTMLInputElement)
    const fieldname = (name as keyof Data)
    const newVal = (() => {
      switch (type) {
        case 'checkbox':
          return checked
        case 'select-one':
          return String(value)
        case 'number':
        case 'radio':
          return Number(value)
        default:
          return value
      }
    })()

    // require change to target to trigger update
    if (currData[fieldname] === newVal) {
      return []
    }

    return [fieldname, newVal]
}

// Generate a custom change handler for any input fields
export function generateChangeHandler<Data extends { id: number }>(
  currData: Data,
  dataList: Data[],
  currIndex: number,
  endpoint: ValueOf<typeof ENDPOINTS>,
  handleUniqueFieldUpdates: (data: Data) => void,
  setDataList: Dispatch<SetStateAction<Data[]>>,
  tags?: string[]
): (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => undefined {
  return (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
    const [fieldname, newVal] = parseChange(currData, event) as [keyof Data, Data[keyof Data]]
    if (!fieldname) {
      return
    }

    setDataList(dataList.map((data, ind) => {
      // modifications only apply to current data (by index)
      if (ind !== currIndex) {
        return data;
      }

      // use spread operator to deep copy, modifying the changed field
      const newData = {
        ...data,
        [fieldname]: newVal,
      }

      // handle any unique field updates (e.g. subject.initial generation)
      handleUniqueFieldUpdates(newData)

      // push changes to db using passed in endpoint's PATCH handler
      fetch(`${endpoint}/${currData.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ [fieldname]: newVal })
        }
      )
        .catch(err => console.log(err))
        .then(res => {
          if (!res?.ok) {
            console.log(`${res?.status} ${res?.statusText} - failed to patch [${String(fieldname)}]: ${newVal}`)
          } else {
            console.log(`${res?.status} ${res?.statusText} - patched [${String(fieldname)}]: ${newVal}`)
          }
          tags?.forEach(tag => revalidateTag(tag))
        })

      // map to data w/ changes to field + unique field updates (e.g. generated initials)
      return newData
    }))
  }
}

/**
 * Custom hook that handles change events for a form field.
 * 
 * @template Data - The type of data being handled by the hook.
 * @param defaultData - The data to default to in case API call fails.
 * @param endpoint - The endpoint for making API requests.
 * @param callback - callback for any side effects prior to APi call (e.g. unique field updates)
 * @returns Current state of data, a state change handler, and a change event handler.
 */
export function useChangeHandler<Data extends { id: number }>(
  defaultData: Data,
  endpoint: ValueOf<typeof ENDPOINTS>,
  callback: (data: Data) => void,
) : [
  Data,
  Dispatch<SetStateAction<Data>>,
  (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
] {
  const [data, setData] = useState(defaultData)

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
        console.error(`${res?.status??'NO STATUS'} ${res?.statusText??'NO STATUS TEXT'} - failed ${request.method} request [${request.body}]`)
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
) : [
  number,
  Dispatch<SetStateAction<number>>
] {
  const router = useRouter()
  const searchParams = new URLSearchParams(useSearchParams().toString())
  const [index, setIndex] = useState(initIndex)

  const setIndexState : Dispatch<SetStateAction<number>> = (value : SetStateAction<number>) => {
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
) : [
  string,
  Dispatch<SetStateAction<string>>
] {
  const router = useRouter()
  const searchParams = new URLSearchParams(useSearchParams().toString())

  const urlTab = searchParams.get('tab')
  const initialTab = (urlTab && allowedTabs.includes(urlTab)) ? urlTab : defaultTab
  const [tab, setTab] = useState(initialTab)

  const setTabState : Dispatch<SetStateAction<string>> = (value : SetStateAction<string>) => {
    searchParams.set('tab', String(value))
    router.push(`?${searchParams.toString()}`)
    setTab(value)
  }

  return [tab, setTabState]
}