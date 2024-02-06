export const DefaultSubjectData = {
  id: 1,
  regtry_id: 0,
  first_name: "",
  middle_name: "",
  last_name: "",
  initials: "",
};
export type SubjectData = typeof DefaultSubjectData

export const DefaultMedRecordData = {
    id: 0,
    first_name: "",
    middle_name: "",
    last_name: "",
    organization: "",
    department: "",
    tel_primary: "",
    fax_primary: "",
    request_sent: false,
    request_date: "",
    response_date: "",
    request_note: "",
}
export type MedRecordData = typeof DefaultMedRecordData

export const DefaultRecruitmentInfoData = {
    id: 0,
    subject_id: 1,
    exclude_all_protocols: false,
    exclude_all_date: "",
    exclude_all_reason: "",
    referral_source_id: 0,
    referral_is_nonprof: false,
    facilitating_program_id: 0,
    initial_contact_date: "",
    referral_comments: "",
    comments: "",
    med_record_packet_mailed_date_1: "",
    med_record_packet_mailed_date_2: "",
    med_record_signed_auth_receive_date: "",
    med_record_permission_receive_date: "",
    med_record_enrollment_status_send_date: "",
}
export type RecruitmentInfoData = typeof DefaultRecruitmentInfoData

export const DefaultSubjReferredData = {
  id: 0,
  create_date: "",
  create_by: "",
  subject_id: 0,
  protocol_id: 0,
  protocol_title: "",
  protocol_key: "",
  subject_referred_status_id: 0,
  subject_referred_status_date: "",
  subject_referred_status_reason: "",
  subject_referred_status_comment: "",
  first_name: "",
  last_name: "",
  regtry_id: 0,
  initial_contact_date: "",
  recruitment_referral_source_id: 0,
  recruitment_referring_physician_name: "",
  demographic_hispanic: "",
  demographic_primary_language: "",
  last_dx: "",
  contact_dx: "",
}
export type SubjReferredData = typeof DefaultSubjReferredData

export const DefaultProtocolData = {
  id: 1,
  status_id: 0,
  start_date: "",
  end_date: "",
  title: "",
  abbreviation: "",
}
export type ProtocolData = typeof DefaultProtocolData

export const DefaultProtocolInfoData = {
  id: 0,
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
}
export type ProtocolInfoData = typeof DefaultProtocolInfoData

export const DefaultStaffData = {
  id: 1,
  create_data: "",
  create_by: "",
  first_name: "",
  middle_name: "",
  last_name: "",
  organization: "",
  department: "",
  tel_primary: "",
  fax_primary: ""
}
export type StaffData = typeof DefaultStaffData

export const DefaultMedicalData = {
  id: 0,
  subject_id: 0,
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
}
export type MedicalData = typeof DefaultMedicalData

export const DefaultContactsData = {
  id: 0,
  subject_id: 0,
  contact_type: "",
  relationship_with_subject: "",
  live_with_subject: false,
  mailing_address: "",
  contact_for_scheduling: "",
  autopsy_contact: false,
  first_name: "",
  middle_name: "",
  last_name: "",
  salutation: "",
  salutation_2: "",
  include_in_email_blasts: true,
  address_street1: "",
  address_street2: "",
  address_city: "",
  address_state: "",
  address_zip: "",
  email_primary: "",
  email_secondary: "",
  tel_home: "",
  tel_work: "",
  tel_mobile: "",
  tel_other: "",
  preferred_phone: "",
  comment: "",
  subject_contact_live_alone: false,
};
export type ContactsData = typeof DefaultContactsData

export const DefaultRegistryInfoData = {
  id: 0,
  naccid: "NIHRC933UUFPW",
  guid: "NIHRC933UUFPW",
  enrollment_date: "",
  status_date: "",
  ucsd_mrn: "NIHRC933UUFPW",
  status_of_registry_protocol: "Unknown",
  demographic_study_partner: "Unknown",
  demographic_study_partner_registry_id: "NIHRC933UUFPW",
  demographic_agree_consent_surrogate_signed: "Unknown",
  surrogate_date: "",
  demographic_agree_outside_contact: "Unknown",
  demographic_procedure_agree_experimental_medication: "Unknown",
  demographic_procedure_agree_consent_autopsy_signed: "Unknown",
  demographic_procedure_consent_autopsy_eyes: "Unknown",
  demographic_procedure_consent_autopsy_chord: "Unknown",
  demographic_procedure_agree_consent_imaging_signed: "Unknown",
  demographic_procedure_agree_consent_imaging_con: "Unknown",
  demographic_procedure_agree_consent_imaging_note: "",
  demographic_procedure_agree_lumbar_puncture_signed: "Unknown",
  demographic_procedure_agree_lumbar_puncture_con: "Unknown",
  demographic_procedure_agree_consent_lumbar_puncture_note: "",
  demographic_procedure_agree_consent_amyloid_imaging: "Unknown",
  demographic_procedure_agree_consent_amyloid_imaging_con: "Unknown",
  demographic_procedure_agree_consent_pet_note: "",
  demographic_procedure_agree_consent_saliva: "Unknown",
  demographic_procedure_agree_consent_saliva_con: "Unknown",
  demographic_procedure_agree_consent_saliva_note: "",
  demographic_procedure_agree_consent_stool: "Unknown",
  demographic_procedure_agree_consent_skin_punch: "Unknown",
  demographic_procedure_agree_consent_tcd_pwv: "Unknown",
  demographic_consent_comment: "",
  dod: "",
  time_died: "",
  cause_of_death: ",",
  where_died: "",
  autopsy: "Unknown",
  autopsy_letter_date_sent: "",
  sympathy_letter_date_sent: "",
  demographic_procedure_agree_body_donation: "Unknown",
  path_id: "",
  death_autopsy_notes: "",
  non_adc_autopsy: false,
  consents_homebound: false,
  demographic_access_to_transportation: false,
  demographic_agree_to_release_address_to_driver: false,


}
export type RegistryInfoData = typeof DefaultRegistryInfoData

export type NamedData = {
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

