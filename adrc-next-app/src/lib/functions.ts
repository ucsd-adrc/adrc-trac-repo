import { ENDPOINTS } from "@/app/constants";
import { NamedData } from "./types";
import { ValueOf } from "next/dist/shared/lib/constants";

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

export async function getDataByID<Data>(id: number, endpoint: ValueOf<typeof ENDPOINTS>, defaultData: Data) {
  // Prepare ID targetting URL
  const url = `${endpoint}/${id}`

  // async fetch
  const response = await fetch(url).catch(err => console.log(err))

  // log unsuccessful requests
  if (!response?.ok) {
    console.log(`Failed to fetch ${url}: ${response?.status}`)
    return [defaultData]
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const json: Promise<{data: Data[]}> = await response?.json()

  // retrieve data from response
  const data = (await json)?.data

  // return serversideprop (data)
  return data
}
