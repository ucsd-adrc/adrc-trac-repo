import { COMBOS, ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { RowData } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { Dispatch, HTMLInputTypeAttribute, HTMLProps, SetStateAction } from "react";

// https://tanstack.com/table/v8/docs/api/core/column-def#meta
declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    inputType: HTMLInputTypeAttribute | "textarea" | "select";
    inputStyles?: HTMLProps<HTMLElement>["className"];
    headerStyles?: HTMLProps<HTMLElement>["className"];
    options?: { [key: number]: string } | Map<number, string>;
    byID?: boolean;
    disabled?: boolean;
  }
}

// https://tanstack.com/table/v8/docs/api/core/table#meta
declare module "@tanstack/react-table" {
  interface TableMeta<TData extends RowData> {
    revertLocalData: (rowIndex: number) => void;
    saveServerData: (rowIndex: number) => void;
    toggleRowEdit: (rowId: string) => void;
    updateLocalData: (rowIndex: number, columnId: string, value: unknown) => void;
    deleteRow: (rowIndex: number) => void;
    endpoint?: ValueOf<typeof ENDPOINTS>;
    editedRows: { [key: string]: boolean };
    serverData: TData[];
    popUpMode?: boolean;
  }
}

export type ComboTableName = ValueOf<typeof COMBOS>;
export type ComboDataMap = Record<ComboTableName, ComboData[]>;
export type ComboEnumMap = Record<ComboTableName, string[]>;

export type NullBool = boolean | null;
export type NullInt = number | null;
export type NullFloat = number | null;

export const DefaultSubjectData = {
  id: 0,
  first_name: "",
  middle_name: "",
  last_name: "",
  initials: "",
  registry_date: "",
  long_date: "",
  adrc_long_id: 0,
  long_status: "",
  registry_status: "",
  informant_name: "",
  dob: "",
  email_primary: "",
};
export type SubjectData = typeof DefaultSubjectData;

export const DefaultSubjectUniqueIdentifierData = {
  first_name: "",
  middle_name: "",
  last_name: "",
  dob: "",
  email_primary: "",
};

export type SubjectUniqueIdentifierData = typeof DefaultSubjectUniqueIdentifierData;

export const DefaultSubjectInsertData = {
  id: 0,
  first_name: "",
  middle_name: "",
  last_name: "",
  adrc_long_id: 0,
};
export type SubjectInsertData = typeof DefaultSubjectInsertData;

export const DefaultRecruitmentInfoData = {
  id: 0,
  subject_id: 1,
  referral_source_combo: "",
  referral_is_nonprof_combo: "",
  facilitating_program_combo: "",
  initial_contact_date: "",
  referring_clinician_name: "",
  referral_comments: "",
  comments: "",
  med_record_packet_mailed_date_1: "",
  med_record_packet_mailed_date_2: "",
  med_record_signed_auth_receive_date: "",
  med_record_permission_receive_date: "",
  med_record_enrollment_status_send_date: "",
};
export type RecruitmentInfoData = typeof DefaultRecruitmentInfoData;

export const DefaultMedRecordData = {
  id: 0,
  subject_id: 0,
  staff_id: 0,
  first_name: "",
  middle_name: "",
  last_name: "",
  credentials: "",
  organization: "",
  department: "",
  tel_primary: "",
  fax_primary: "",
  request_date: "",
  response_date: "",
  request_note: "",
};
export type MedRecordData = typeof DefaultMedRecordData;

export const DefaultSubjReferredData = {
  id: 0,
  subject_id: 0,
  protocol_id: null as NullInt,
  title: "",
  protocol_key: "",
  subject_referred_status_combo: "",
  subject_referred_status_date: "",
  subject_referred_status_reason: "",
  subject_referred_status_comment: "",
  first_name: "",
  last_name: "",
  adrc_long_id: null as NullInt,
  initial_contact_date: "",
  referral_source_combo: "",
  referring_clinician_name: "",
  hispanic: "",
  demographic_language_1: "",
  last_dx: "",
  contact_dx: "",
  consent_date: "",
  valid: true,
};
export type SubjReferredData = typeof DefaultSubjReferredData;

export const { title: _, ...DefaultProtoAssignedData } = DefaultSubjReferredData;
export type ProtoAssignedData = typeof DefaultProtoAssignedData;

export const DefaultLabMriData = {
  id: 0,
  subject_id: 0,
  protocol_id: null as NullInt,
  scheduled_date: "",
  scan_available: "",
  scanned_date: "",
  combo_scanner_type: "",
  combo_scanner_location: "",
  vmri_analyzed: "",
  notes: "",
};
export type LabMriData = typeof DefaultLabMriData;

export const DefaultLabLpData = {
  id: 0,
  subject_id: 0,
  protocol_id: null as NullInt,
  scheduled_date: "",
  extracted_date: "",
  adrc_visit: null as NullInt,
  ccs_extracted: null as NullInt,
  csf_sid: "",
  analyzed: "",
  ncrad_collected_date: "",
  ncrad_sent_date: "",
  local_lab_send_date: "",
  notes: "",
  clinician: "",
};
export type LabLpData = typeof DefaultLabLpData;

export const DefaultLabPetData = {
  id: 0,
  subject_id: 0,
  protocol_id: null as NullInt,
  scheduled_date: "",
  scanned_date: "",
  combo_pet_image_type: "",
  combo_scan_available: "",
  combo_scan_analyzed: "",
  notes: "",
};
export type LabPetData = typeof DefaultLabPetData;

export const DefaultLabPwvData = {
  id: 0,
  subject_id: 0,
  protocol_id: null as NullInt,
  test_date: "",
  adrc_visit: null as NullInt,
  notes: "",
};
export type LabPwvData = typeof DefaultLabPwvData;

export const DefaultLabSkinData = {
  id: 0,
  subject_id: 0,
  protocol_id: null as NullInt,
  test_date: "",
  adrc_visit: null as NullInt,
  notes: "",
};

export type LabSkinData = typeof DefaultLabSkinData;

export const DefaultProtocolData = {
  id: 0,
  status_combo: "",
  title: "",
  abbreviation: "",
  primary_contact_staff_id: null as NullInt,
  primary_investigator_id: null as NullInt,
  secondary_investigator_id: null as NullInt,
};
export type ProtocolData = typeof DefaultProtocolData;

export const DefaultProtocolInfoData = {
  id: 0,
  description: "",
  primary_contact_staff_id: null as NullInt,
  primary_investigator_id: null as NullInt,
  secondary_investigator_id: null as NullInt,
  funding_source_combo: "",
  funding_start_date: "",
  funding_end_date: "",
  grant_key: "",
  ucsd_irb_key: "",
  ucsd_irb_initial_approval_date: "",
  ucsd_irb_current_approval_date: "",
  ucsd_irb_expire_date: "",
  start_date: "",
  end_date: "",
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
  combo_subject_language: "",
  scanner_type_combo: "",
  scanner_location: "",
  require_blood_work: false,
  require_mri: false,
  require_neuropsych_testing: false,
  require_lumbar_puncture: false,
  require_pet_tau: false,
  tau_pet_tracers: "",
  require_pet_amyloid: false,
  amyloid_pet_tracers: "",
  require_skin_biopsy: false,
  require_brain_autopsy: false,
  require_other: false,
  require_other_note: "",
  require_pwv: false,
};
export type ProtocolInfoData = typeof DefaultProtocolInfoData;

export const DefaultStaffData = {
  create_data: "",
  id: 0,
  is_active: false,
  inactive_date: "",
  has_clinician: false,
  is_from_ucsd: false,
  is_from_adrc: false,
  is_promatora: false,
  staff_type_combo: "",
  staff_location_id: "",
  staff_url: "",
  first_name: "",
  middle_name: "",
  last_name: "",
  credentials: "",
  organization: "",
  department: "",
  medical_group: "",
  outreach_speciality: "",
  ucsd_mail_code: "",
  email_primary: "",
  email_alternate: "",
  tel_primary: "",
  fax_primary: "",
  tel_primary_ext: "",
  fax_primary_note: "",
  address1_street1: "",
  address1_street2: "",
  address1_city: "",
  address1_state: "",
  address1_zip: "",
  outreach_visit_date: "",
  visit_notes: "",
};
export type StaffData = typeof DefaultStaffData;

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
  demographic_procedure_agree_lumbar_puncture_con: "",
  demographic_procedure_agree_consent_lumbar_puncture_note: "",
  demographic_procedure_agree_consent_imaging_con: "",
  demographic_procedure_agree_consent_imaging_note: "",
  demographic_procedure_agree_consent_pet_imaging_con: "",
  demographic_procedure_agree_consent_pet_note: "",
  ad_disease_modifying: "",
  ad_disease_modifying_memo: "",
  ad_symptomatic: "",
  ad_symptomatic_memo: "",
  ms_famhxad: "",
  adhx_comment: "",
};
export type MedicalData = typeof DefaultMedicalData;

export const DefaultContactsData = {
  id: 0,
  subject_id: 0,
  contact_type: "",
  relationship_with_subject: "",
  live_with_subject: null as NullBool,
  is_mailing_address_combo: "",
  agree_contact_for_scheduling_combo: "",
  autopsy_contact: null as NullBool,
  first_name: "",
  middle_name: "",
  last_name: "",
  salutation: "",
  include_in_email_blasts: null as NullBool,
  address_street1: "",
  address_street2: "",
  address_city: "",
  address_state: "",
  address_zip: "",
  has_different_mailing_address: false,
  mailing_address_street1: "",
  mailing_address_street2: "",
  mailing_address_city: "",
  mailing_address_state: "",
  mailing_address_zip: "",
  email_primary: "",
  email_secondary: "",
  phone_primary: "",
  phone_primary_mobile: null as NullBool,
  phone_alt: "",
  phone_alt_mobile: null as NullBool,
  comment: "",
  valid: true,
};
export type ContactsData = typeof DefaultContactsData;

export const DefaultSubjectDemographics = {
  id: 0,
  dob: "",
  dod: "",
  age: null as NullInt,
  demographic_sex_at_birth: "",
  demographic_gender: "",
  demographic_gender_other: "",
  demographic_marital_status_combo: "",
  demographic_handedness: "",
  subject_occupation: "",
  veteran: "",
  demographic_race: [] as string[],
  demographic_race_additional: "",
  hispanic: "",
  demographic_country_origin: [] as string[],
  education_level: null as NullInt,
  education_highest: "",
  demographic_language_1: "",
  demographic_language_1_degree: "",
  demographic_language_2: "",
  demographic_language_2_degree: "",
  demographic_language_3: "",
  demographic_language_3_degree: "",
  demographic_language_testing: "",
  demographic_language_caregiver: "",
  subject_contact_type: "",
  agreements_last_reviewed: "",
};
export type SubjectDemographicsData = typeof DefaultSubjectDemographics;

export const DefaultSubjectRegistry = {
  id: 0,
  exclude_all_protocols: false,
  exclude_all_date: "",
  exclude_all_reason: "",
  naccid: "",
  guid: "0",
  ucsd_mrn: "",
  uds_redcapid: 0,
  subject_referred_status_combo: "",
  enrollment_date: "",
  subject_referred_status_date: "",
  demographic_study_partner: "",
  informant: null as NullInt,
  demographic_consent_caregiver: "",
  demographic_agree_consent_surrogate_signed: "",
  surrogate_date: "",
  surrogate_name: "",
  consents_homebound: false,
  demographic_access_to_transportation: true,
  demographic_agree_to_release_address_to_driver: false,
  demographic_agree_outside_contact: "",
  demographic_procedure_agree_experimental_medication: "",
  demographic_procedure_consent_autopsy: "",
  demographic_procedure_consent_autopsy_eyes: "",
  demographic_procedure_consent_autopsy_skin: "",
  demographic_procedure_consent_autopsy_chord: "",
  demographic_procedure_agree_consent_imaging: "",
  demographic_procedure_agree_consent_imaging_con: "",
  demographic_procedure_agree_consent_imaging_note: "",
  demographic_procedure_agree_lumbar_puncture: "",
  demographic_procedure_agree_lumbar_puncture_con: "",
  demographic_procedure_agree_consent_lumbar_puncture_note: "",
  demographic_procedure_agree_consent_pet_imaging: "",
  demographic_procedure_agree_consent_pet_imaging_con: "",
  demographic_procedure_agree_consent_pet_note: "",
  demographic_procedure_agree_consent_saliva: "",
  demographic_procedure_agree_consent_saliva_con: "",
  demographic_procedure_agree_consent_saliva_note: "",
  demographic_procedure_agree_consent_stool: "",
  demographic_procedure_agree_consent_skin_punch: "",
  demographic_procedure_agree_consent_tcd_pwv: "",
  demographic_consent_comment: "",
  dod: "",
  time_died: "",
  cause_of_death: "",
  where_died: "",
  autopsy: "",
  autopsy_letter_date_sent: "",
  sympathy_letter_date_sent: "",
  demographic_procedure_agree_body_donation: "",
  path_key: "",
  non_adc_autopsy: false,
  sympathy_card_sent: "",
  death_autopsy_notes: "",
  demographic_last_agreement_update_date: "",
};

export type SubjectRegistryData = typeof DefaultSubjectRegistry;

export const DefaultSubjectLongitudinal = {
  id: 0,
  demographic_consent_version: "",
  demographic_consent_version_date: "",
  demographic_procedure_agree_consent_autopsy_signed: "",
  demographic_procedure_agree_consent_autopsy_signed_date: "",
  demographic_procedure_agree_consent_imaging_signed: "",
  demographic_procedure_agree_lumbar_puncture_signed: "",
  wants_diagnosis: "",
  wants_neuropsych: "",
  wants_biomarker: "",
  feedback_to: "",
  feedback_by_email: "",
  release_records_signed: "",
  release_records_clinician: "",
  uds_enrollment_date: "",
  uds_last_visit_date: "",
  uds_next_date: "",
  status_change_date: "",
  changed_uds_status: "",
  subject_status_adrc_xfer: "",
  subject_status_adrc_xfer_direction: "",
  subject_status_adrc_xfer_name: "",
  scheduling_notes: "",
  visit_notes: "",
  informant: null as NullInt,
  dual_language_testing_required: false,
  ftd_forms: "",
  dlb_forms: "",
  another_affiliated_center: "",
  transferred_to_and_from: "",
  downs_module_needed: "",
};

export type SubjectLongitudinal = typeof DefaultSubjectLongitudinal;

export const DefaultVisitsData = {
  id: 0,
  subject_id: 0,
  yr_in_study: 0,
  uds_yr: 0,
  exam_date: "",
  visit_coordinator: 0,
  coordinator_location: "",
  neuro_date: "",
  visit_md: 0,
  md_location: "",
  psych_date: "",
  visit_psychometrist: 0,
  psychometrist_location: "",
  biometrics_date: "",
  visit_biometrist: 0,
  ncrad_date_collected: "",
  ncrad_date_sent: "",
  local_lab_date_sent: "",
  notes: "",
  diagnosis_call_date: "",
  diagnosis_call_clinician: "",
  diagnosis_call_note: "",
  diagnosis_letter_send_date: "",
  feedback_letter_send_date: "",
  apt_letter_send_date: "",
  visit_transportation_provided: false,
  compensation_made: "",
  compensation_note: "",
};

export type VisitsData = typeof DefaultVisitsData;

export const DefaultStaffInfoData = {
  // create_data: "",
  id: 0,
  is_active: false,
  inactive_date: "",
  has_clinician: false,
  is_from_ucsd: false,
  is_from_adrc: false,
  is_promatora: false,
  staff_type_combo: "",
  staff_location_id: "",
  staff_url: "",
  first_name: "",
  middle_name: "",
  last_name: "",
  credentials: "",
  organization: "",
  department: "",
  medical_group: "",
  outreach_speciality: "",
  ucsd_mail_code: "",
  email_primary: "",
  email_alternate: "",
  tel_primary: "",
  fax_primary: "",
  tel_primary_ext: "",
  fax_primary_note: "",
  tel_primary_note: "",
  med_record_tel: "",
  med_record_fax: "",
  address1_street1: "",
  address1_street2: "",
  address1_city: "",
  address1_state: "",
  address1_zip: "",
  outreach_visit_date: "",
  visit_notes: "",
  // status: "",
  status_date: "",
};
export type StaffInfoData = typeof DefaultStaffInfoData;

export const DefaultCognitiveData = {
  id: 0,
  subject_id: 0,
  yr_in_study: null as NullInt,
  mmse_date: "",
  moca_date: "",
  drs_date: "",
  dx_date: "",
  dx: "",
  cdr_date: "",
  neuro_date: "",
  neuro_dx: "",
  neuro_dx_other: "",
  visit_date: "",
  source_protocol: "",
  cog_comment: "",
  mmse: null as NullInt,
  moca: null as NullInt,
  drs: null as NullInt,
  cdr_glob: null as NullFloat,
  moca_mis: 0,
  t_moca: 0,
  contact_memory_prob: "",
  contact_memory_prob_onset_yr: "",
};
export type CognitiveData = typeof DefaultCognitiveData;

export const DefaultComboData = {
  id: 0,
  enum: "",
};
export type ComboData = typeof DefaultComboData;

export const DefaultComboStateAbbrevData = {
  id: 0,
  state: "",
  abbrev: "",
};
export type ComboStateAbbrevData = typeof DefaultComboStateAbbrevData;

export const DefaultAutopsyReportData = {
  id: 0,
  adrc_long_id: null as NullInt,
  first_name: "",
  middle_name: "",
  last_name: "",
  dob: "",
  age: null as NullInt,
  dod: "",
  demographic_sex_at_birth: "",
  demographic_gender: "",
  contact_first_name: "",
  contact_last_name: "",
  contact_type: "",
  relationship_with_subject: "",
  mailing_address_street1: "",
  mailing_address_street2: "",
  mailing_address_city: "",
  mailing_address_state: "",
  mailing_address_zip: "",
  time_died: "",
  cause_of_death: "",
  where_died: "",
  death_autopsy_notes: "",
  patient_type: "",
  patient_type_notes: "",
  mortuary_plans: "",
};

export type AutopsyReportData = typeof DefaultAutopsyReportData;

export const DefaultParticipantReportData = {
  id: 0,
  regtry_id: 0,
  adrc_long_id: null as NullInt,
  first_name: "",
  middle_name: "",
  last_name: "",
  dob: "",
  dod: "",
  age: null as NullInt,
  yr_in_study: null as NullInt,
  education_level: "",
  hispanic: "",
  demographic_country_origin: "",
  demographic_language_testing: "",
  referral_source_combo: "",
  referral_is_nonprof_combo: "",
  initial_contact_date: "",
  facilitating_program_combo: "",
  referring_clinician_name: "",
  referral_comments: "",
  comments: "",
  contact_type: "",
  p_agree_contact: "",
  p_email_primary: "",
  p_email_secondary: "",
  p_phone_primary: "",
  p_phone_primary_mobile: null,
  p_phone_alt: "",
  p_phone_alt_mobile: null,
  i_agree_contact: "",
  i_email_primary: "",
  i_email_secondary: "",
  i_phone_primary: "",
  i_phone_primary_mobile: null,
  i_phone_alt: "",
  i_phone_alt_mobile: null,
  preferred_phone: "",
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
  ad_disease_modifying: "",
  ad_disease_modifying_memo: "",
  ad_symptomatic: "",
  ad_symptomatic_memo: "",
  ms_famhxad: "",
  adhx_comment: "",
  demographic_procedure_agree_consent_imaging_note: "",
  demographic_procedure_agree_consent_lumbar_puncture_note: "",
  demographic_procedure_agree_consent_pet_note: "",
  demographic_procedure_agree_consent_pet_imaging_con: "",
  demographic_procedure_agree_lumbar_puncture_con: "",
  demographic_procedure_agree_consent_imaging_con: "",
  demographic_procedure_agree_consent_autopsy_signed: "",
  demographic_procedure_agree_consent_pet_imaging: "",
  demographic_procedure_agree_consent_imaging: "",
  demographic_procedure_agree_lumbar_puncture: "",
  visit_date: "",
  lm_date: "",
  lm_immediate_recall: null as NullInt,
  lm_delayed_recall: null as NullInt,
  cs_date: "",
  cs_immediate_recall: null as NullInt,
  cs_delayed_recall: null as NullInt,
  source_protocol: null as NullInt,
  contact_memory_prob_onset_yr: "",
  contact_memory_prob: "",
  adrc_diagnosis: "",
  cog_comment: "",
  moca_mis: null as NullInt,
  t_moca: null as NullInt,
  moca: null as NullInt,
  mmse: null as NullInt,
  cdr_glob: 0 as NullFloat,
  drs: null as NullInt,
  adrc_visit: 0,
};

export type ParticipantReportData = typeof DefaultParticipantReportData;

export const DefaultSubjectDemographic = {
  id: 1,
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
  demographic_language_1: "",
  demographic_language_1_degree: "",
  demographic_language_2: "",
  demographic_language_2_degree: "",
  demographic_language_3: "",
  demographic_language_3_degree: "",
  demographic_language_testing: "",
  demographic_language_caregiver: "",
  subject_contact_type: "",
};

export type SubjectDemographic = typeof DefaultSubjectDemographic;

export const DefaultMRIPopupData = {
  id: 0,
  mri_contraindicat_pacemaker: "",
  mri_contraindicat_pacemaker_note: "",
  mri_contraindicat_metalhead: "",
  mri_contraindicat_metalhead_note: "",
  mri_contraindicat_metaleyes: "",
  mri_contraindicat_metaldevice: "",
  mri_contraindicat_metaldevice_note: "",
  mri_metal_dental: "",
  mri_bone_joint_surg: "",
  mri_weight_req: "",
  mri_pregnant: "",
  mri_claustrophobia: "",
  mri_med_prob_laying: "",
  mri_yes_laying_pain: "",
  mri_iud: "",
  mri_surgey_vessels: "",
  mri_yes_surgery_vessels: "",
  mri_metal_body: "",
  mri_yes_metal_body: "",
  mri_unremove_pierce: "",
  mri_yes_unremove_pierce: "",
  mri_cerebrospinal_shunt: "",
  mri_tattoo_dyes: "",
  mri_yes_tats_dyes: "",
  mri_prev_surgery: "",
  mri_surgery_date: "",
  mri_surgery_details: "",
  mri_medcon_mri: "",
  mri_yes_medcon_mri: "",
  mri_asthma_allergies: "",
  mri_yes_asthma_allergies: "",
  mri_transdermal_patch: "",
  mri_yes_trans_patch: "",
  mri_hear_aids_dentures: "",
  mri_notes: "",
  mri_last_updated: "",
};

export type MRIPopupData = typeof DefaultMRIPopupData;

export const DefaultLPPopupData = {
  id: 0,
  lp_head_injuries: "",
  lp_med_conflcit_clot: "",
  lp_disease_conflcit_clot: "",
  lp_neurological_problems: "",
  lp_allergy_lla: "",
  lp_notes: "",
  lp_spinal_injury: "",
  lp_spinal_injury_note: "",
  lp_spinal_fusion: "",
  lp_spinal_fusion_note: "",
  lp_spinal_stenosis: "",
  lp_scoliosis: "",
  lp_bmi: "",
  lp_last_updated: "",
};

export type LPPopupData = typeof DefaultLPPopupData;

export const DefaultPETPopupData = {
  id: 0,
  pet_hist_rad_therapy: "",
  pet_recent_pet_scan: "",
  pet_date_last_pet: "",
  pet_notes: "",
  pet_last_updated: "",
};

export type PETPopupData = typeof DefaultPETPopupData;

export const DefaultReferredLabCountData = {
  subject_id: NaN,
  protocol_id: NaN,
  subject_referred_status_combo: "",
  mri_count: -1,
  amy_count: -1,
  tau_count: -1,
  pwv_count: -1,
  lp_count: -1,
};
export type ReferredLabCountData = typeof DefaultReferredLabCountData;

export const DefaultLabRecordCountEntry = {
  protocol_id: NaN,
  count: NaN,
};
export type LabRecordCountEntry = typeof DefaultLabRecordCountEntry;

export const DefaultSchedulingBeataData = {
  visit_status: "",
  telephone: -1 as NullInt,
  stat_desc: "",
  adrc_long_id: -1 as NullInt,
  informant: -1 as NullInt,
  last_name: "",
  first_name: "",
  mmax_of_yr_in_study: -1 as NullInt,
  exam_date: "",
  nurse: "",
  md: "",
  neuro_date: "",
  psychometrist: "",
  psych_date: "",
  notes: "",
  hispanic: "",
  demographic_language_1: "",
  demographic_language_2: "",
  demographic_language_testing: "",
  lst_drs: -1 as NullInt,
  lst_drs_dat: "",
  last_dx: "",
  lst_dx_dat: "",
  demographic_procedure_agree_lumbar_puncture_signed: "",
  demographic_procedure_agree_consent_imaging_signed: "",
  age: -1 as NullInt,
  ncrad_blood: "",
  demographic_agree_to_release_address_to_driver: "",
};
export type SchedulingBeataData = typeof DefaultSchedulingBeataData;

export const DefaultConsentAutopsyData = {
  subject_id: NaN,
  adrc_long_id: null as NullInt,
  last_name: "",
  first_name: "",
  demographic_procedure_consent_autopsy: "",
  subject_status: "",
};
export type ConsentAutopsyData = typeof DefaultConsentAutopsyData;

export const DefaultSubjectLabLP = {
  adrc_long_id: -1 as NullInt,
  demographic_sex_at_birth: "",
  age: "",
  last_dx: "",
  subject_id: 0,
  lp_date_extracted: "",
  protocol_id: null as NullInt,
  lp_ccs_extracted: null as NullInt,
  notes: "",
  adrc_visit: null as NullInt,
  lp_csfid: "",
  lp_analyzed: "",
  lp_date_ncrad_collected: "",
  lp_date_ncrad_sent: "",
  lp_date_local_lab_sent: "",
  lp_date_scheduled: "",
  protocol_title: "",
  subject_referred_status_combo: "",
  subject_referred_status_date: "",
};

export const DefaultSubjectLabMri = {
  adrc_long_id: null as NullInt,
  demographic_sex_at_birth: "",
  age: null as NullInt,
  last_dx: "",
  subject_id: null as NullInt,
  protocol_id: null as NullInt,
  scanned_date: "",
  combo_scanner_type: "",
  combo_scanner_location: "",
  scan_available: "",
  notes: "",
  vmri_analyzed: "",
  protocol_title: "",
  subject_referred_status_combo: "",
  subject_referred_status_date: "",
};

export const DefaultMailingData = {
  contact_type: "",
  adrc_long_id: null as NullInt,
  last_name: "",
  first_name: "",
  contact_last_name: "",
  contact_first_name: "",
  middle_name: "",
  salutation: "",
  mailing_address_street1: "",
  mailing_address_street2: "",
  mailing_address_city: "",
  mailing_address_state: "",
  mailing_address_zip: "",
  is_mailing_address_combo: "",
  subject_status: "",
  demographic_language_1: "",
  demographic_language_2: "",
  demographic_language_testing: "",
  demographic_language_caregiver: "",
  email_primary: "",
};
export type MailingData = typeof DefaultMailingData;

export const DefaultNursingLabelData = {
  adrc_long_id: 0,
  initials: "",
  exam_date: "",
  yr_in_study: 0,
  nurse_initials: "",
  nurse_id: "",
};
export type NursingLabelData = typeof DefaultNursingLabelData;

export const DefaultEmailData = {
  email_primary: "",
  subject_id: null as NullInt,
  contact_type: "",
  subject_status: "",
  subject_demographic_consent_contact: "",
  subject_demographic_consent_date: "",
  include_in_email_blasts: "",
  hispanic: "",
  last_dx: "",
  demographic_language_1: "",
  demographic_language_1_degree: "",
  demographic_language_2: "",
  demographic_language_2_degree: "",
};
export type EmailData = typeof DefaultEmailData;

export const DefaultEmailingStaff = {
  email_primary: "",
  last_name: "",
  first_name: "",
  is_active: "",
  is_from_ucsd: "",
  has_clinician: "",
};
export type EmailingStaff = typeof DefaultEmailingStaff;

export const DefaultSubjectsContactsList = {
  adrc_long_id: "",
  email_primary: "",
  id: "",
  subject_id: "",
  contact_type: "",
  relationship_with_subject: "",
  live_with_subject: "",
  is_mailing_address_combo: "",
  agree_contact_for_scheduling_combo: "",
  autopsy_contact: "",
  first_name: "",
  middle_name: "",
  last_name: "",
  salutation: "",
  include_in_email_blasts: "",
  mailing_address_street1: "",
  mailing_address_street2: "",
  mailing_address_city: "",
  mailing_address_state: "",
  mailing_address_zip: "",
  comment: "",
  email_secondary: "",
  phone_primary: "",
  phone_primary_mobile: "",
  phone_alt: "",
  phone_alt_mobile: "",
};
export type SubjectsContactsList = typeof DefaultSubjectsContactsList;

export const DefaultBeataAlgorithm = {
  adrc_long_id: -1 as NullInt,
  last_name: "",
  first_name: "",
  yr_in_study: -1 as NullInt,
  nurse_first_name: "",
  exam: "",
  md: "",
  neuro: "",
  psychometrist: "",
  psych_date: "",
  subject_status_description: "",
  referral_source_combo: "",
  facilitating_program_combo: "",
  clinical_impression: "",
  last_dx: "",
  subject_id: -1,
  expr1: -1,
  hispanic: "",
  initial_contact_date: "",
  enrollment_date: "",
  demographic_agree_to_release_address_to_driver: "",
  visit_transportation_provided: "",
};
export type BeataAlgorithmData = typeof DefaultBeataAlgorithm;

export const DefaultSubjectLabPet = {
  adrc_long_id: null as NullInt,
  demographic_sex_at_birth: "",
  age: "",
  last_dx: "",
  subject_id: 0,
  protocol_id: null as NullInt,
  scanned_date: "",
  combo_scan_available: "",
  combo_pet_image_type: "",
  title: "",
  subject_referred_status_combo: "",
  subject_referred_status_date: "",
};

export const DefaultNeuroNotEnteredAtSDSC = {
  adrcid: null as NullInt,
  subject_id: 0,
  yr_in_study: null as NullInt,
  neuro_date: "",
  visit_md: null as NullInt,
  neuro_dx: "",
};

export const DefaultCgReferralInfo1 = {
  id: 0,
  adrc_long_id: null as NullInt,
  dob: "",
  demographic_sex_at_birth: "",
  hispanic: "",
  subject_status: "",
  demographic_consent_caregiver: "",
  initial_contact_date: "",
  referral_source_combo: "",
  facilitating_program_combo: "",
  referring_clinician_name: "",
  referral_comments: "",
  protocol_id: null as NullInt,
  subject_referred_status_combo: "",
  subject_referred_status_reason: "",
  subject_referred_status_comment: "",
  subject_referred_status_date: "",
};

export const DefaultOldPendingProtocols = {
  protocol: "",
  tracid: 0,
  adrc_long_id: 0,
  status: "",
  status_date: "",
  status_reason: "",
  status_comment: "",
};
export type OldPendingProtocolsData = typeof DefaultOldPendingProtocols;

export const DefaultCommunicationsLogData = {
  id: 0,
  subject_id: 0,
  protocol_id: 0,
  contact_date_and_time: "",
  documented_by: "",
  contacted_by: "",
  method_of_contact: "",
  contact_type: "",
  spoke_to: "",
  regarding: "",
  outcome: "",
  comments: "",
  protocol_status: "",
};
export type CommunicationsLogData = typeof DefaultCommunicationsLogData;

export const DefaultDWSData = {
  id: 0,
  adrc_long_id: null as NullInt,
  initials: "",
  dob: "",
  dod: "",
  age: null as NullInt,
  demographic_gender: "",
  education_level: null as NullInt,
  demographic_language_testing: "",
  veteran: "",
  subject_occupation: "",
  demographic_agree_consent_surrogate_signed: "",
  relationship_with_subject: "",
  yr_in_study: null as NullInt,
  exam_date: "",
  last_psych_date: "",
  last_diagnosis: "",
  status: "",
  status_description: "",
  coordinator: "",
  recruitment_referral: "",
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
  ad_disease_modifying: "",
  ad_disease_modifying_memo: "",
  ad_symptomatic: "",
  ad_symptomatic_memo: "",
  ms_famhxad: "",
  adhx_comment: "",
  agree_to_mri: "",
  last_mri: "",
  mri_protocol_title: "",
  contra_mri: "",
  agree_to_lp: "",
  last_lp: "",
  lp_protocol_title: "",
  contra_lp: "",
  agree_to_pet: "",
  last_pet_amy: "",
  last_pet_tau: "",
  pet_amy_protocol_title: "",
  pet_tau_protocol_title: "",
  contra_pet: "",
  agree_to_skin: "",
  skin_protocol_title: "",
  last_skin: "",
  agree_to_intervention_trial: "",
  consent_autopsy: "",
  consent_autopsy_date: "",
  demographic_procedure_agree_consent_imaging_note: "",
  demographic_procedure_agree_consent_lumbar_puncture_note: "",
  demographic_procedure_agree_consent_pet_note: "",
  wants_diagnosis: "",
  wants_neuropsych: "",
  wants_biomarker: "",
  feedback_to: "",
  visits: [
    {
      yr_in_study: 0,
      visit_date: "",
      contact_memory_prob: "",
      neuro_dx: "",
      dx: "",
      mmse: "",
      moca: "",
      moca_mis: "",
      t_moca: "",
      drs: "",
      cdr_glob: "",
      source_protocol: "",
      cog_comment: "",
    },
  ],
};

export type DWSData = typeof DefaultDWSData;

export const DefaultDWSProtocolAssignedData = {
  protocol_id: 0,
  subject_referred_status_date: "",
  subject_referred_status_combo: "",
};

export type ProtocolAssignedData = typeof DefaultDWSProtocolAssignedData;

export const DefaultSubjectIdentifierData = {
  id: 0,
  adrc_long_id: 0,
  non_hispanic_adrc_long_id: 0,
  hispanic_adrc_long_id: 0,
  young_onset_adrc_long_id: 0,
  down_syndrome_adrc_long_id: 0,
  autopsy_only_adrc_long_id: 0,
  is_enrolled: true,
};
export type SubjectIdentifierData = typeof DefaultSubjectIdentifierData;

export const DefaultAddendumData = {
  id: 0,
  adrc_long_id: null as NullInt,
  dob: "",
  gender: "",
  race: "",
  marital_status: "",
  race_additional: "",
  hispanic: "",
  education_level: null as NullInt,
  language_1: "",
  handedness: "",
  nurse: "",
  uds_yr: null as NullInt,
  subject_contact_address1_zip: "",
  exam: "",
};

export const DefaultAdrcContactData = {
  id: 0,
  adrc_long_id: null as NullInt,
  create_date: "",
  dob: "",
  subject_name: "",
  visit_number: null as NullInt,
  appointment_date: "",
  neuro_date: "",
  facilitating_program_combo: "",
  address_street_1: "",
  address_street_2: "",
  address_city: "",
  address_state: "",
  address_zip: "",
  home_phone: "",
  office_phone: "",
  other_phone: "",
  email: "",
  subject_agree_contact: "",
  language_testing: "",
  dual_language_testing_required: false,
  visit_type: "",
  language_1: "",
  language_1_degree: "",
  language_2: "",
  language_2_degree: "",
  referral_source_combo: "",
  contact_type: "",
  informant_name: "",
  informant_relationship: "",
  informant_duration: "",
  informant_address_street1: "",
  informant_address_street2: "",
  informant_address_city: "",
  informant_address_state: "",
  informant_address_zip: "",
  informant_home_phone: "",
  informant_office_phone: "",
  informant_other_phone: "",
  informant_email: "",
  informant_agree_contact: "",
  next_of_kin_name: "",
  next_of_kin_duration: "",
  next_of_kin_relationship: "",
  next_of_kin_address_street1: "",
  next_of_kin_address_street2: "",
  next_of_kin_address_city: "",
  next_of_kin_address_state: "",
  next_of_kin_address_zip: "",
  next_of_kin_home_phone: "",
  next_of_kin_office_phone: "",
  next_of_kin_other_phone: "",
  next_of_kin_email: "",
  next_of_kin_agree_contact: "",
  ftd_module_needed: "",
};

export type AdrcContactData = typeof DefaultAdrcContactData;

export type AddendumData = typeof DefaultAddendumData;

export type NamedData = {
  first_name: string;
  middle_name: string;
  last_name: string;
  credentials?: string;
};

export type ShibData = {
  expiration?: number;
  client_address?: string;
  protocol?: string;
  identity_provider?: string;
  authn_instant?: string;
  authncontext_class?: string;
  attributes?: {
    name: string;
    values: string[];
  }[];
};

export const ValidAuthLevels = ["affiliate", "staff", "admin"] as const;
export type AuthLevelTypes = (typeof ValidAuthLevels)[number];

export type AuthContext = {
  authLevel: AuthLevelTypes;
  authorized_protocol_ids: NullInt[];
  isReadonlyTab: boolean;
  setIsReadonlyTab: Dispatch<SetStateAction<boolean>>;
  authPages: Partial<typeof MAIN_PAGES>;
  shibData: ShibData;
  adUserName: string;
  setAdUserData: React.Dispatch<React.SetStateAction<any>>;
};

export const DefaultAuthContext: AuthContext = {
  authLevel: "affiliate",
  authorized_protocol_ids: [],
  isReadonlyTab: true,
  setIsReadonlyTab: () => {},
  authPages: {},
  shibData: {},
  adUserName: "",
  setAdUserData: () => {},
};

export type AdUserData = {
  aduser: string;
  auth_level: AuthLevelTypes;
  authorized_protocol_ids: number[];
};

export const DefaultAdUserData: AdUserData = {
  aduser: "",
  auth_level: "affiliate",
  authorized_protocol_ids: [0],
};

export const LocalDevAdUserData: AdUserData = {
  aduser: "adrc_developer",
  auth_level: "admin",
  authorized_protocol_ids: [0],
};
