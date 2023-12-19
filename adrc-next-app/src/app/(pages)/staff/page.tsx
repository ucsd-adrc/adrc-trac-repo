import { ProfessionalContactData, columns } from "./columns";
import { ENDPOINTS, StaffData } from "@/app/constants";
import Staff from "./Staff";
  
type StaffJsonResponse = {
    data: StaffData[]
}
  
async function getData(): Promise<StaffData[]> {
    // async fetch on protocols endpoint
    const res = await fetch(`${ENDPOINTS.staff}`).catch(err => console.log(err))
  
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
