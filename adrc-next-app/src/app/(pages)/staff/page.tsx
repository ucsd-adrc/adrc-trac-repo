import { StaffData } from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import Staff from "./Staff";
  
type StaffJsonResponse = {
    data: StaffData[]
}
  
async function getData(): Promise<StaffData[]> {
    // async fetch on protocols endpoint
    const res = await fetch(`${ENDPOINTS.staff}`, { cache: "no-store" }).catch(err => console.log(err))
  
    // log unsuccessful requests
    if (!res?.ok) {
      console.log(`Failed to fetch ${ENDPOINTS.staff}: ${res?.status}`)
    }
  
    // retrieve entire JSON resonse
    const resp: Promise<StaffJsonResponse> = await res?.json()
  
    // retrieve data from response
    const staffList = (await resp)?.data
  
    return staffList
}

export default async function Wrapper() {
    const staffList = await getData()
    return <Staff
      staffData={staffList}
    />
  }
