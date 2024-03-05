import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { Subjects } from "./subjects";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";
import { DefaultProtocolData, DefaultStaffData, DefaultSubjectData, ProtocolData, StaffData, SubjectData } from "@/lib/types";
import { getData } from "@/lib/functions";

type JsonResponse = {
  data: ProtocolData[]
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
