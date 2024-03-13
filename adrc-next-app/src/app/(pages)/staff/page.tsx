import { resolveParam } from "@/lib/utils";
import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { DefaultStaffData, StaffData } from "@/lib/types";
import Staff from "./Staff";
import { redirect } from "next/navigation";
import { getData } from "@/lib/functions";

export default async function Wrapper({
  searchParams
} : {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const staffList = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData)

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
