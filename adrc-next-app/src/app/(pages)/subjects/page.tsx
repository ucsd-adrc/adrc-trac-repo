import { DefaultSubject, ENDPOINTS, MAIN_PAGES, SubjectData } from "@/app/constants";
import { Subjects } from "./subjects";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";
import { DefaultSubjectData, SubjectData } from "@/lib/types";

async function getSubjectData() {
  // async fetch on subjects endpoint
  const res = await fetch(`${ENDPOINTS.subjects}`, { cache: "no-store" }).catch(
    (err) => console.log(err),
  );

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.subjects}: ${res?.status}`);
    return [DefaultSubjectData]
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const resp: Promise<{
    data: SubjectData[];
    offset: number;
    limit: number;
  }> = await res?.json();

  // retrieve data from response
  const subjectList = (await resp)?.data;

  // return serversideprop (data)
  return subjectList;
}

// server-side component wrapper for the Subject page
// - uses server caching and prerending for faster page loadup
export default async function Wrapper({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const subjectList = await getSubjectData();
  const id = parseInt(resolveParam("id", searchParams) ?? "1");
  let index = subjectList.findIndex((subject) => subject.id === id);
  if (index == -1 && id != 1) {
    redirect(`${MAIN_PAGES.Subjects}?id=1`);
  }

  return (
    <Subjects
      initialIndex={index}
      subjectlist={subjectList}
    />
  );
}
