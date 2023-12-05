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

export type SubjectDemographics = {
  id: number,
  create_date?: string,
  create_by: string,
  dob?: string, 
  demographic_sex_at_birth: string,
  demographic_gender: string,
  demographic_marital_status: string,
  demographic_handedness: string,
  subject_occupation: string,
  veteran: string,
  demographic_race: string,
  demographic_race_additional: string,
  hispanic: string,
  demographic_country_origin: string,
  education_level: number,
  education_comment: string,
  education_potential: string,
  demographic_language_1: string,
  demographic_language_2: string,
  demographic_language_3: string,
  demographic_language_testing: string,
  demographic_language_caregiver: string,
  subject_contact_type: string,
  demographic_language_1_degree: string,
  demographic_language_2_degree: string,
  demographic_language_3_degree: string
};

type JsonResponse = {
  data: SubjectData[]
  total: number
  offset: number
}

type DemographicResponse = {
  data: SubjectDemographics[]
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

export async function getSubjectDemographicData() {
  // async fetch on subjects endpoint
  const res = await fetch(`${ENDPOINTS.subject_demographic}`, {cache: 'no-store'}).catch(err => console.log(err)) // TODO: change endpoints request

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.subject_demographic}: ${res?.status}`) // TODO: change endpoints request
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const resp: Promise<DemographicResponse> = await res?.json()

  // retrieve data from response
  const subjectDemList = (await resp)?.data

  // return serversideprop (data)
  return subjectDemList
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

  const subjectDemList = await getSubjectDemographicData()
  let initialDemIndex = subjectDemList.findIndex(subject => subject.id === initialID)
  if (initialDemIndex === -1) {
    redirect(MAIN_PAGES.Subjects)
  }

  return <Subjects
    initialIndex={index}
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
    subjectDemList={(subjectDemList && subjectDemList.length && Object.keys(subjectDemList[0]).length) ? subjectDemList : [{
      id: 0,
      create_date: "",
      create_by: "",
      dob: "", 
      demographic_sex_at_birth: "",
      demographic_gender: "",
      demographic_marital_status: "",
      demographic_handedness: "",
      subject_occupation: "",
      veteran: "",
      demographic_race: "",
      demographic_race_additional: "",
      hispanic: "",
      demographic_country_origin: "",
      education_level: 0,
      education_comment: "",
      education_potential: "",
      demographic_language_1: "",
      demographic_language_2: "",
      demographic_language_3: "",
      demographic_language_testing: "",
      demographic_language_caregiver: "",
      subject_contact_type: "",
      demographic_language_1_degree: "",
      demographic_language_2_degree: "",
      demographic_language_3_degree: ""
    }]}
  />
}