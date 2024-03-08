import { resolveParam } from "@/lib/utils";
import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { DefaultStaffData, StaffData } from "@/lib/types";
import Staff from "./Staff";
import { redirect } from "next/navigation";

async function getData(): Promise<StaffData[]> {
  // async fetch on protocols endpoint
  const res = await fetch(`${ENDPOINTS.staff}`,
  { cache: "no-cache" }
).catch(err => console.log(err))
  
  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.staff}: ${res?.status}`)
    return [DefaultStaffData]
  }

  // retrieve entire JSON resonse
  const resp: Promise<{
    data: StaffData[];
  }> = await res?.json()

  // retrieve data from response 
  const staffList = (await resp)?.data

  return staffList
}

export default async function Wrapper({
  searchParams
} : {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const staffList = await getData()

  const id= parseInt(resolveParam('id', searchParams) ?? '1')
  let index = staffList.findIndex(staff => staff.id === id)
  if (index == -1 && id != 1 ) {
    redirect(`${MAIN_PAGES["Professional Contacts"]}?id=1`)
  }

  return <Staff
    initialIndex={index}
    stafflist = {staffList}
  />
}
