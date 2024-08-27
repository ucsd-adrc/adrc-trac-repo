// import { resolveParam } from "@/lib/utils";
// import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
// import { DefaultStaffData, StaffData } from "@/lib/types";
// import Staff from "./Staff";
// import { redirect } from "next/navigation";
// import { getData } from "@/lib/functions";

// export default async function Wrapper({
//   searchParams,
// }: {
//   searchParams: { [key: string]: string | string[] | undefined };
// }) {
//   const staffList = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData);

//   const id = parseInt(resolveParam("id", searchParams) ?? "0");
//   let index = staffList.findIndex((staff) => staff.id === id);
//   if (index == -1) {
//     redirect(MAIN_PAGES["Professional Contacts"]);
//   }

//   return <Staff initialIndex={index} stafflist={staffList} />;
// }

import { resolveParam } from "@/lib/utils";
import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { DefaultStaffData, StaffData } from "@/lib/types";
import Staff from "./Staff";
import AddContact from "./AddContact";
import { redirect } from "next/navigation";
import { getData } from "@/lib/functions";
import FinalizeContact from "./FinalizeContact";

export default async function Wrapper({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const staffList = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData);

  const page = resolveParam("page", searchParams) ?? "";
  const id = parseInt(resolveParam("id", searchParams) ?? "0");

  if (page === "add-contact") {
    return <AddContact />;
  }

  if (page === "finalize-contact"){
    return <FinalizeContact/>;
  }

  let index = staffList.findIndex((staff) => staff.id === id);
  if (index === -1) {
    redirect(MAIN_PAGES["Professional Contacts"]);
  }

  return <Staff initialIndex={index} stafflist={staffList} />;
}

