import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import Protocols from "./Protocols";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";
import { DefaultProtocolData, DefaultStaffData, ProtocolData, StaffData } from "@/lib/types";
import { getData } from "@/lib/functions";

export default async function Wrapper({
  searchParams
} : {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const protocolList = await getData<ProtocolData>(ENDPOINTS.protocols, DefaultProtocolData)
  const staffList = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData)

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
