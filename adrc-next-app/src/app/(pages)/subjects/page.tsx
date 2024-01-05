import { DefaultSubject, ENDPOINTS, MAIN_PAGES, SubjectData } from "@/app/constants";
import { Subjects } from "./subjects";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";

type JsonResponse = {
  data: SubjectData[]
  total: number
  offset: number
}

export type ContactsData = {
  subject_contact_live_alone: boolean,
  subject_contact_email_blast: boolean,
  subject_contact_autocopy: boolean,
}
export async function getSubjectData() {
  // async fetch on subjects endpoint
  const res = await fetch(`${ENDPOINTS.subjects}`, {cache: 'no-store'}).catch(err => console.log(err))

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.subjects}: ${res?.status}`)
    return [DefaultSubject]
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const resp: Promise<JsonResponse> = await res?.json()

  // retrieve data from response
  const subjectList = (await resp)?.data

  // return serversideprop (data)
  return subjectList
}

type NamedData = {
  first_name: string;
  middle_name: string;
  last_name: string;
};

export function getFullName(data: NamedData) {
  return ([
    data.first_name,
    data.middle_name,
    data.last_name
  ] as string[])
    .filter(a => a)
    .join(' ')
}

export function getInitials(data: NamedData) {
  return ([
    data.first_name,
    data.middle_name,
    data.last_name
  ] as string[])
    .filter(a => a)
    .map(a => a.toUpperCase()[0])
    .join('')
}


// server-side component wrapper for the Subject page
// - uses server caching and prerending for faster page loadup
export default async function Wrapper({
  searchParams
} : {
  searchParams: { [key: string]: string | string[] | undefined}
}) {
  const subjectList = await getSubjectData()
  const id = parseInt(resolveParam('id', searchParams) ?? '1')
  let index = subjectList.findIndex(subject => subject.id === id)
  if (index == -1 && id != 1) {
    redirect(`${MAIN_PAGES.Subjects}?id=1`)
  }

  return <Subjects
    initialIndex={index}
    subjectlist={subjectList}
  />
}