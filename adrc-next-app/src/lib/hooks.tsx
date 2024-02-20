import { ENDPOINTS } from "@/app/constants";
import { ValueOf } from "next/dist/shared/lib/constants";
import { Dispatch, HTMLInputTypeAttribute, HTMLProps, SetStateAction, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getDataByID, parseChange } from "./functions";
import { CellContext, RowData } from "@tanstack/react-table";

// https://tanstack.com/table/v8/docs/api/core/column-def#meta
declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    inputType: HTMLInputTypeAttribute | "textarea";
    inputStyles?: HTMLProps<HTMLElement>["className"];
    options?: { [key: number]: string}
  }
}

export const useEditableInputCell = <TData extends RowData & {id: number}, TValue>({ 
  getValue, 
  row, 
  column, 
  table 
} : CellContext<TData, TValue>) => {
  // meta contains logic (callbacks) and info (variables) passed in during
  // column or table creation
  const tableMeta = table.options.meta
  const columnMeta = column.columnDef.meta

  // derive any other necessary info from CellContext
  const rowIndex = row.index
  const labelName = column.id
  const initialValue = columnMeta?.inputType === 'date' ? (getValue() as string).replace(/T\d\d(:\d\d)*$/, '') : getValue()

  // use existing hook to generate changeHandler
  // const [rowData, setRowData, changeHandler] = useChangeHandler<TData>(
  //   table.options.data[rowIndex], 
  //   tableMeta?.endpoint!, 
  //   () => {}
  // )

  const disabled = !tableMeta?.editedRows[row.id]

  return columnMeta?.inputType === 'select' ? (
    <select
      key={initialValue as string}
      disabled={disabled}
      title={labelName+rowIndex}
      name={labelName}
      className={columnMeta?.inputStyles}
      defaultValue={initialValue as string}
      onChange={(e) => tableMeta?.updateLocalData(rowIndex, labelName, e.target.value)}
    > 
      {
        Object.entries(columnMeta?.options!).map(([label, val], _) => (
          <option key={label} value={val}>{val}</option>
        ))
      }
      {
        !Object.values(columnMeta?.options!).includes(initialValue as string) &&
        <option hidden value={initialValue as string}>{initialValue as string}</option>
      }
    </select>
  ) : (
    <input
      disabled={disabled}
      title={labelName+rowIndex}
      name={labelName}
      className={columnMeta?.inputStyles}
      type={columnMeta?.inputType || 'text'}
      value={initialValue as string}
      onChange={(e) => tableMeta?.updateLocalData(rowIndex, labelName, e.target.value)}
    />
  )
}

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
  useEffect(() => {
    getDataByID<Data>(
      id,
      endpoint,
      defaultData,
      params
    ).then(responseData => {

      // Don't show [Default]
      if (JSON.stringify(responseData) === JSON.stringify([defaultData])) {
        setLocalData([])
        return
      }

      // otherwise, set responseData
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