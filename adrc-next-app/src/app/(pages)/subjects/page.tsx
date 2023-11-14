import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { Subjects } from "./subjects";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";

export type SubjectData = {
  first_name: string;
  middle_name: string;
  last_name: string;
  initials: string;
  id: number;
  regtry_id: number;
  recruitment_exclude_all_protocols: boolean,
  recruitment_exclude_all_date: string,
  recruitment_exclude_all_reason: string,
  recruitment_referral_source_id: number,
  recruitment_referral_is_nonprof: boolean,
  recruitment_facilitating_program_id: number,
  recruitment_initial_contact_date: string,
  recruitment_referral_comments: string,
  recruitment_comments: string,
  recruitment_packet_mailed_date_1: string,
  recruitment_packet_mailed_date_2: string,
  recruitment_signed_auth_received: string,
  recruitment_perm_provide_enrollment_status_receive_date: string,
  recruitment_enrollment_status_send_date: string,
};

type JsonResponse = {
  data: SubjectData[]
  total: number
  offset: number
}

export async function getSubjectData() {
  // async fetch on subjects endpoint
  const res = await fetch(`${ENDPOINTS.subjects}`, {cache: 'no-store'}).catch(err => console.log(err))

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.subjects}: ${res?.status}`)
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
  const initialID = parseInt(resolveParam('id', searchParams) ?? '1')
  let initialIndex = subjectList.findIndex(subject => subject.id === initialID)
  if (initialIndex === -1 && initialID != 1) {
    redirect(`${MAIN_PAGES.Subjects}?id=1`)
  }

  return <Subjects
    initialIndex={initialIndex}
    subjectlist={(subjectList && subjectList.length && Object.keys(subjectList[0]).length) ? subjectList : [{
      id: 0,
      first_name: "",
      middle_name: "",
      last_name: "",
      initials: "",
      regtry_id: 0,
      recruitment_exclude_all_protocols: false,
      recruitment_exclude_all_date: "",
      recruitment_exclude_all_reason: "",
      recruitment_referral_source_id: 0,
      recruitment_referral_is_nonprof: false,
      recruitment_facilitating_program_id: 0,
      recruitment_initial_contact_date: "",
      recruitment_referral_comments: "",
      recruitment_comments: "",
      recruitment_packet_mailed_date_1: "",
      recruitment_packet_mailed_date_2: "",
      recruitment_signed_auth_received: "",
      recruitment_perm_provide_enrollment_status_receive_date: "",
      recruitment_enrollment_status_send_date: "",
    }]}
  />
}