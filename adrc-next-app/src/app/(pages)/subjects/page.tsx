import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { Subjects } from "./subjects";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";
import { DefaultProtocolData, DefaultStaffData, DefaultSubjectData, ProtocolData, StaffData, SubjectData } from "@/lib/types";
import { getData } from "@/lib/functions";

// server-side component wrapper for the Subject page
// - uses server caching and prerending for faster page loadup
export default async function Wrapper({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const subjectList = await getData<SubjectData>(ENDPOINTS.subjects, DefaultSubjectData);
  const staffList = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData);
  const protocolList = await getData<ProtocolData>(ENDPOINTS.protocols, DefaultProtocolData);

  const id = parseInt(resolveParam("id", searchParams) ?? "1");
  let index = subjectList.findIndex((subject) => subject.id === id);
  if (index == -1 && id != 1) {
    redirect(`${MAIN_PAGES.Subjects}?id=1`);
  }

  return (
    <Subjects
      initialIndex={index}
      subjectlist={subjectList}
      stafflist={staffList}
      protocollist={protocolList}
    />
  );
}
