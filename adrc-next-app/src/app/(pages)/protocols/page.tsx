import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import Protocols from "./Protocols";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";

export type ProtocolData = {
  id: number,
  status_id: number,
  start_date: string,
  end_date: string,
  title: string,
  abbreviation: string,
  description: string,
  primary_investigator_id: number,
  secondary_investigator_id: number,
  funding_src_id: number,
  funding_start_date: string,
  funding_end_date: string,
  grant_key: string,
  ucsd_IRB_key: string,
  ucsd_IRB_initial_approval_date: string,
  ucsd_IRB_current_approval_date: string,
  ucsd_IRB_expire_date: string,
  enrollment_start_date: string,
  enrollment_end_date: string,
  assigned_subjects_count: number,
  adrc_enroll_is_necessary: boolean,
  subject_dx_normal: boolean,
  subject_dx_mci: boolean,
  subject_dx_ad: boolean,
  subject_dx_dlb: boolean,
  subject_dx_pdd: boolean,
  subject_dx_ftd: boolean,
  subject_dx_pdmci: boolean,
  subject_dx_psp: boolean,
  subject_dx_cbd: boolean,
  subject_age_min: number,
  subject_age_max: number,
  subject_moca_min: number,
  subject_moca_max: number,
  subject_mmse_min: number,
  subject_mmse_max: number,
  subject_lang_english: boolean,
  subject_lang_spanish: boolean,
  subject_lang_bilingual: boolean,
  scanner_type_id: number,
  scanner_location: string,
  require_blood_work: boolean,
  require_mri: boolean,
  require_neuropsych_testing: boolean,
  require_lumbar_puncture: boolean,
  require_pet_tau: boolean,
  require_pet_amyloid: boolean,
  require_skin_biopsy: boolean,
  require_brain_autopsy: boolean,
  require_other: boolean,
  require_other_note: string,
}

export type StaffData = {
  id: number,
  create_data: Date,
  create_by: string,
  first_name: string,
  middle_name: string,
  last_name: string,
  organization: string,
  department: string,
  tel_primary: string
  fax_primary: string,
}

type JsonResponse = {
  data: ProtocolData[]
}

type StaffJsonResponse = {
  data: StaffData[]
}

export function getProtocolName(data: { id: number, title: string }) {
  return ([
    data.id,
    data.title
  ] as string[])
    .filter(a => a)
    .join(') ')
}

async function getProtocolData() {
  // async fetch on protocols endpoint
  const res = await fetch(`${ENDPOINTS.protocols}`).catch(err => console.log(err))

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.protocols}: ${res?.status}`)
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const resp: Promise<JsonResponse> = await res?.json()

  // retrieve data from response
  const protocolList = (await resp)?.data

  // return serversideprop (data)
  return protocolList
}

async function getPIData() {
  // async fetch on protocols endpoint
  const res = await fetch(`${ENDPOINTS.staff}`).catch(err => console.log(err))

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.staff}: ${res?.status}`)
  }

  // retrieve entire JSON resonse
  const resp: Promise<StaffJsonResponse> = await res?.json()

  // retrieve data from response
  const staffList = (await resp)?.data

  // return serversideprop (data)
  return staffList
}

export default async function Wrapper({
  searchParams
} : {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const protocolList = await getProtocolData()
  const staffList = await getPIData()

  const id= parseInt(resolveParam('id', searchParams) ?? '1')
  let index = protocolList.findIndex(protocol => protocol.id === id)
  if (index == -1 && id != -1 ) {
    redirect(`${MAIN_PAGES.Protocols}?id=1`)
  }

  return <Protocols
  initialIndex={index}
    protocollist={(protocolList && protocolList.length && Object.keys(protocolList[0]).length) ? protocolList : [{
      id: 0,
      status_id: 0,
      start_date: "",
      end_date: "",
      title: "",
      abbreviation: "",
      description: "",
      primary_investigator_id: 0,
      secondary_investigator_id: 0,
      funding_src_id: 0,
      funding_start_date: "",
      funding_end_date: "",
      grant_key: "",
      ucsd_IRB_key: "",
      ucsd_IRB_initial_approval_date: "",
      ucsd_IRB_current_approval_date: "",
      ucsd_IRB_expire_date: "",
      enrollment_start_date: "",
      enrollment_end_date: "",
      assigned_subjects_count: 0,
      adrc_enroll_is_necessary: false,
      subject_dx_normal: false,
      subject_dx_mci: false,
      subject_dx_ad: false,
      subject_dx_dlb: false,
      subject_dx_pdd: false,
      subject_dx_ftd: false,
      subject_dx_pdmci: false,
      subject_dx_psp: false,
      subject_dx_cbd: false,
      subject_age_min: 0,
      subject_age_max: 0,
      subject_moca_min: 0,
      subject_moca_max: 0,
      subject_mmse_min: 0,
      subject_mmse_max: 0,
      subject_lang_english: false,
      subject_lang_spanish: false,
      subject_lang_bilingual: false,
      scanner_type_id: 0,
      scanner_location: "",
      require_blood_work: false,
      require_mri: false,
      require_neuropsych_testing: false,
      require_lumbar_puncture: false,
      require_pet_tau: false,
      require_pet_amyloid: false,
      require_skin_biopsy: false,
      require_brain_autopsy: false,
      require_other: false,
      require_other_note: "",

    }]} 
    staffList = { staffList ?? [
        {
          id: 0,
          create_data: Date,
          create_by: "",
          first_name: "",
          middle_name: "",
          last_name: "",
          organization: "",
          department: "",
          tel_primary: ""
        }
      ] 
    }
  />
}