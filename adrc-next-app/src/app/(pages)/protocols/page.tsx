import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import Protocols from "./Protocols";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";
import { DefaultProtocolData, DefaultStaffData, ProtocolData, StaffData } from "@/lib/types";


type JsonResponse = {
  data: ProtocolData[]
}

type StaffJsonResponse = {
  data: StaffData[]
}

async function getProtocolData() {
  // async fetch on protocols endpoint
  const res = await fetch(
    `${ENDPOINTS.protocols}`,
    { cache: "no-cache" }
  ).catch(err => console.log(err))

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.protocols}: ${res?.status}`)
    return [DefaultProtocolData]
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const resp: Promise<JsonResponse> = await res?.json()

  // retrieve data from response
  const protocolList = (await resp)?.data

  // return serversideprop (data)
  return protocolList
}

async function getPIData() {
  // async fetch on protocols endpoint
  const res = await fetch(
    `${ENDPOINTS.staff}`,
    { cache: "no-cache" }
  ).catch(err => console.log(err))

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.staff}: ${res?.status}`)
    return [DefaultStaffData]
  }

  // retrieve entire JSON resonse
  const resp: Promise<StaffJsonResponse> = await res?.json()

  // retrieve data from response
  const staffList = (await resp)?.data

  // return serversideprop (data)
  return staffList
}

export default async function Wrapper({
  searchParams
} : {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const protocolList = await getProtocolData()
  const staffList = await getPIData()

  const id= parseInt(resolveParam('id', searchParams) ?? '1')
  let index = protocolList.findIndex(protocol => protocol.id === id)
  if (index == -1 && id != 1 ) {
    redirect(`${MAIN_PAGES.Protocols}?id=1`)
  }

  return <Protocols
    initialIndex={index}
    protocollist={protocolList} 
    staffList = { staffList }
  />
}
