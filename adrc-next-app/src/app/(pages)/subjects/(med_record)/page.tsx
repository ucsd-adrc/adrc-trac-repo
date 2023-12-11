import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { Medical } from "./med_record";
import { Subjects } from "../subjects";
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

export type MedicalData = {
  id: number;
	ms_stroke: string;
	ms_stroke_memo: string;
	ms_cancer: string;
	ms_cancer_memo: string;
	ms_diabetes_insulindep: string;
	ms_headtraum_wloss: string;
	ms_trauma_comment: string;
	ms_psychiatric_dx: string;
	ms_psychiatric_dx_memo: string;
	ms_dementia_dx: string;
	ms_dementia_dx_memo: string;
	ms_mci_dx: string;
	ms_mci_dx_memo: string;
	procedure_agree_lumbar_puncture_con: string;
	procedure_agree_consent_lumbar_puncture_note: string;
	procedure_agree_consent_imaging_con: string;
	procedure_agree_consent_imaging_note: string;
	procedure_agree_consent_amyloid_imaging_con: string;
	procedure_agree_consent_pet_note: string;
	ad_disease_modifying: string;
	ad_disease_modifying_memo: string;
	ad_symptomatic: string;
	ad_symptomatic_memo: string;
	ms_famhxad: string;
  adhx_comment: string;
};

type JsonResponse = {
    data: SubjectData[]
    total: number
    offset: number
};

type MedicalResponse = {
    data: MedicalData[]
};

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
};

export async function getSubjectMedicalData(index: number) {
    // async fetch on subjects endpoint
    const res = await fetch(`${ENDPOINTS.subject_medical}/${index}`, {cache: 'no-store'}).catch(err => console.log(err))
  
    // log unsuccessful requests
    if (!res?.ok) {
      console.log(`Failed to fetch ${ENDPOINTS.subject_medical}/${index}: ${res?.status}`)
    }
  
    // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
    const resp: Promise<MedicalResponse> = await res?.json()
  
    // retrieve data from response
    const subjectmedicalList = (await resp)?.data
  
    // return serversideprop (data)
    return subjectmedicalList
};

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
};

export function getInitials(data: NamedData) {
  return ([
    data.first_name,
    data.middle_name,
    data.last_name
  ] as string[])
    .filter(a => a)
    .map(a => a.toUpperCase()[0])
    .join('')
};

export default async function Wrapper({
    searchParams
  } : {
    searchParams: { [key: string]: string | string[] | undefined}
  }) {
    const subjectList = await getSubjectData();
    const id = parseInt(resolveParam('id', searchParams) ?? '1');
    let index = subjectList.findIndex(subject => subject.id === id);
    if (index == -1 && id != 1) {
      redirect(`${MAIN_PAGES.Subjects}?id=1`)
    }

    const subjectmedicalList = await getSubjectMedicalData(13555);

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

      subjectmedicalList={(subjectmedicalList && subjectmedicalList.length && Object.keys(subjectmedicalList[0]).length) ? subjectmedicalList : [{
        id: 0,
        ms_stroke: "",
        ms_stroke_memo: "",
        ms_cancer: "",
        ms_cancer_memo: "",
        ms_diabetes_insulindep: "",
        ms_headtraum_wloss: "",
        ms_trauma_comment: "",
        ms_psychiatric_dx: "",
        ms_psychiatric_dx_memo: "",
        ms_dementia_dx: "",
        ms_dementia_dx_memo: "",
        ms_mci_dx: "",
        ms_mci_dx_memo: "",
        procedure_agree_lumbar_puncture_con: "",
        procedure_agree_consent_lumbar_puncture_note: "",
        procedure_agree_consent_imaging_con: "",
        procedure_agree_consent_imaging_note: "",
        procedure_agree_consent_amyloid_imaging_con: "",
        procedure_agree_consent_pet_note: "",
        ad_disease_modifying: "",
        ad_disease_modifying_memo: "",
        ad_symptomatic: "",
        ad_symptomatic_memo: "",
        ms_famhxad: "",
        adhx_comment: "",
      }]}
    />

  }