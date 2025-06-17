import { AuthLevelTypes } from "@/lib/types";

export const SURVEY_LINK = `${process.env.NEXT_PUBLIC_SURVEY_LINK}`;

export const SHIB_LOGOUT_URL = `/Shibboleth.sso/Logout?return=${process.env.NEXT_PUBLIC_SHIB_LOGOUT_URL}?target=${process.env.NEXT_PUBLIC_SHIB_REDIRECT_TARGET}`;
const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL;
const API_BASE_URL = "/api";
const SERVER_SIDE_API_BASE_URL = process.env.SERVER_SIDE_FETCH_URL ?? API_BASE_URL;

export const ADUSER_DEFAULT = "adrc_user";
export const ADUSER_HEADER = "X_aduser";
export const ADUSER_SHIB_HEADER = "adusername";

export const ENDPOINTS = {
  subjects: `${SERVER_SIDE_API_BASE_URL}/subject`,
  med_records: `${API_BASE_URL}/med_record`,
  protocols: `${SERVER_SIDE_API_BASE_URL}/protocol`,
  protocol_info: `${API_BASE_URL}/protocol_info`,
  staff: `${SERVER_SIDE_API_BASE_URL}/staff`,
  subject_referred: `${API_BASE_URL}/subject_referred`,
  subject_demographic: `${API_BASE_URL}/subject_demographics`,
  subject_recruitment: `${API_BASE_URL}/subject_recruitment`,
  subject_medical: `${API_BASE_URL}/subject_medical`,
  subject_lab_mri: `${API_BASE_URL}/subject_lab_mri`,
  subject_lab_lp: `${API_BASE_URL}/subject_lab_lp`,
  subject_lab_pet: `${API_BASE_URL}/subject_lab_pet`,
  subject_lab_pwv: `${API_BASE_URL}/subject_lab_pwv`,
  subject_lab_skin: `${API_BASE_URL}/subject_lab_skin`,
  contacts: `${API_BASE_URL}/contacts`,
  subject_demographics: `${API_BASE_URL}/subject_demographics`,
  subject_registry: `${API_BASE_URL}/subject_registry`,
  subject_cognitive: `${API_BASE_URL}/subject_cognitive`,
  score_bbl: `${API_BASE_URL}/score_bbl`,
  subject_longitudinal: `${API_BASE_URL}/longitudinal`,
  visits: `${API_BASE_URL}/visits`,
  combo: `${API_BASE_URL}/combo`,
  autopsy: `${API_BASE_URL}/autopsy`,
  addendum: `${API_BASE_URL}/addendum`,
  participant: `${API_BASE_URL}/participant`,
  adrccontact: `${API_BASE_URL}/adrccontact`,
  referred_lab_count: `${API_BASE_URL}/qry_subject_referred_lab_record_count`,
  scheduling_beata_qa: `${API_BASE_URL}/qry_scheduling_beata`,
  consent_autopsy_qa: `${API_BASE_URL}/qry_consent_autopsy`,
  beata_algorithm_qa: `${API_BASE_URL}/qry_beata_algorithm`,
  subject_lab_lp_qa: `${API_BASE_URL}/qry_subject_lab_lp`,
  subject_lab_mri_qa: `${API_BASE_URL}/qry_subject_lab_mri`,
  communications_log: `${API_BASE_URL}/communications_log`,
  DWS: `${API_BASE_URL}/dws`,
  Protocol_DWS: `${API_BASE_URL}/subject_referred/dws`,
  subject_identifier: `${API_BASE_URL}/subject_identifier`,
  aduser: `${API_BASE_URL}/aduser`,
  qry_cg_referral_info1: `${API_BASE_URL}/qry_cg_referral_info1`,
  qry_cg_referral_info1_csv: `${API_BASE_URL}/qry_cg_referral_info1/csv`,
  qry_subject_lab_pet: `${API_BASE_URL}/qry_subject_lab_pet`,
  qry_neuro_not_entered_at_sdsc: `${API_BASE_URL}/qry_neuro_not_entered_at_sdsc`,
  qry_old_pending_protocols: `${API_BASE_URL}/qry_old_pending_protocols`,
  email_list_active: `${API_BASE_URL}/qry_emailing_list_active`,
  email_list: `${API_BASE_URL}/qry_emailing_list`,
  email_list_eblasts: `${API_BASE_URL}/qry_emailing_list_eblasts_ok`,
  email_list_eblasts_no_long: `${API_BASE_URL}/qry_emailing_list_eblasts_ok_no_long`,
  email_list_staff: `${API_BASE_URL}/qry_emailing_staff`,
  subject_contacts_list: `${API_BASE_URL}/qry_subjects_contacts_list`,
  mailing_list_english: `${API_BASE_URL}/qry_mailing_list`,
  mailing_list_english_csv: `${API_BASE_URL}/qry_mailing_list/csv`,
  mailing_list_hispanic: `${API_BASE_URL}/qry_mailing_list_hispanic`,
  mailing_list_hispanic_csv: `${API_BASE_URL}/qry_mailing_list_hispanic/csv`,
  nursing_label: `${API_BASE_URL}/qry_nursing_label`,
  redcap: `${API_BASE_URL}/redcap_records`,
} as const;

export const COMBOS = {
  referral_src: "combo_referral_src",
  subject_referred_status: "combo_referred_status",
  yes_no: "combo_yes_no",
  scanner_availability: "combo_scanner_availability",
  scanner_type: "combo_scanner_type",
  scanner_location: "combo_scanner_location",
  pet_image_type: "combo_pet_image_type",
  yes_no_maybe: "combo_yes_no_maybe",
  feedback_letter_send: "combo_feedback_letter_sent",
  yes_no_na: "combo_yes_no_na",
  compensation_made: "combo_accepted_rejected",
  sex_at_birth: "combo_demographic_sex_at_birth",
  gender: "combo_demographic_gender",
  marital: "combo_demographic_marital_status",
  handedness: "combo_demographic_handedness",
  yes_no_unknown: "combo_yes_no_unknown",
  race: "combo_demographic_race",
  yes_no_decline: "combo_yes_no_decline",
  country_origin: "combo_demographic_country_origin",
  language: "combo_demographic_language",
  language_degree: "combo_demographic_language_degree",
  coordinator_loc: "combo_coordinator_location",
  md_loc: "combo_md_location",
  psych_loc: "combo_psych_location",
  center: "combo_xfer_center",
  xfer_direction: "combo_xfer_direction",
  contact_relationship: "combo_subject_contact_relationship",
  state_abbrev: "combo_usps_state_abbrev",
  yes_no_med_hx: "combo_yes_no_med_hx",
  facilitating_program: "combo_facilitating_program",
  agree_outside_contact: "combo_agree_outside_contact",
  funding_src: "combo_funding_src",
  protocol_status: "combo_protocol_status",
  staff_type: "combo_staff_type",
  visits_comp_made: "combo_accepted_rejected",
  salutation: "combo_salutation",
  language_contact_type: "combo_subject_contact_type",
  source_protocol: "combo_source_protocol",
  subject_language: "combo_subject_language",
  consent_version: "combo_subject_consent_version",
  clinical_impression_options_memory_screening: "combo_clinical_impression_options_memory_screening",
  clinical_impression_options: "combo_clinical_impression_options",
  tau_pet_tracers: "combo_tau_pet_tracers",
  amyloid_pet_tracers: "combo_amyloid_pet_tracers",
  education_level: "combo_education_level",
  type_of_contact_email: "combo_communications_log_type_of_contact_email",
  type_of_contact_phone: "combo_communications_log_type_of_contact_phone",
  type_of_contact_other: "combo_communications_log_type_of_contact_other",
  spoke_to: "combo_communications_log_spoke_to",
  regarding: "combo_communications_log_regarding",
  outcome_email: "combo_communications_log_outcome_email",
  outcome_phone: "combo_communications_log_outcome_phone",
  outcome_other: "combo_communications_log_outcome_other",
  referred_reason: "combo_referred_reason",
  uds_new_status: "combo_uds_new_status",
} as const;

export const MAIN_PAGES = {
  Home: "/",
  Protocols: "/protocols",
  Participants: "/subjects",
  "Professional Contacts": "/staff",
  "Participant Reports": "/subject-reports",
  Administration: ADMIN_URL!,
} as const;

export type ALLOWED_MAIN_PAGES = keyof typeof MAIN_PAGES;

export const AUTH_RESTRICTED_PAGES: Record<AuthLevelTypes, ALLOWED_MAIN_PAGES[]> = {
  admin: [],
  staff: ["Administration"],
  affiliate: ["Administration", "Participant Reports", "Participants"],
};

export const SUBJECT_TABS_WIP_MAP = {
  "": false,
  Contacts: false,
  Demographics: false,
  "Medical Hx": false,
  "Cognitive Profile": false,
  Registry: false,
  Longitudinal: false,
  Procedure: false,
  "Protocols Assigned": false,
  Recruitment: false,
} as const;

export type ALLOWED_SUBJECT_TABS = keyof typeof SUBJECT_TABS_WIP_MAP;

export const PROTOCOL_TABS = ["", "Protocol Participants", "Protocol Info"] as const;

export type ALLOWED_PROTOCOL_TABS = (typeof PROTOCOL_TABS)[number];

// Type for mapping Pages to list of Tabs that should be readonly
// Enforce "Subjects" to list Subject tabs
// Enforce "Protocols" to list Protocol tabs
type ReadonlyTabsMap = {
  [k in ALLOWED_MAIN_PAGES]?: k extends "Participants"
    ? ALLOWED_SUBJECT_TABS[]
    : k extends "Protocols"
      ? ALLOWED_PROTOCOL_TABS[]
      : never;
};

// Map AuthLevel to tabs that should be limited to readonly under each page
export const AUTH_READONLY_TABS: Record<AuthLevelTypes, ReadonlyTabsMap> = {
  affiliate: {
    Protocols: ["Protocol Info"],
    Participants: ["Longitudinal", "Protocols Assigned"],
  },
  staff: {},
  admin: {},
};

export const ENUM_YES_NO = {
  0: "No",
  1: "Yes",
  2: "",
} as const;

export const ENUM_PLACEHOLDER = {
  0: "",
} as const;

export const RADIO_ADRC_ENROLL_IS_NECESSARY_MAP = ({
  adrc_enroll_is_necessary,
}: {
  adrc_enroll_is_necessary: boolean;
}) => ({
  adrc_enroll_is_necessary: [
    { label: "Yes", value: 1, checked: adrc_enroll_is_necessary },
    { label: "No", value: 0, checked: !adrc_enroll_is_necessary },
  ],
});

export const CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP = ({
  dual_lang_testing_required,
}: {
  dual_lang_testing_required: boolean;
}) => ({
  dual_language_testing_required: {
    label: "Dual Language Testing Required",
    checked: dual_lang_testing_required,
  },
});

export const CHECK_OPTIONS_TRANSPORTATION_MAP = ({
  visit_transportation_provided,
}: {
  visit_transportation_provided: boolean;
}) => ({
  visit_transportation_provided: {
    label: "",
    checked: visit_transportation_provided,
  },
});

export const CHECK_OPTIONS_EXCLUDE_MAP = ({ exclude_all_protocols }: { exclude_all_protocols: boolean }) => ({
  exclude_all_protocols: { label: "", checked: exclude_all_protocols },
});

export const CHECK_OPTIONS_DIAGNOSIS_MAP = ({
  subject_dx_normal,
  subject_dx_mci,
  subject_dx_ad,
  subject_dx_dlb,
  subject_dx_pdd,
  subject_dx_ftd,
  subject_dx_pdmci,
  subject_dx_psp,
  subject_dx_cbd,
}: {
  subject_dx_normal: boolean;
  subject_dx_mci: boolean;
  subject_dx_ad: boolean;
  subject_dx_dlb: boolean;
  subject_dx_pdd: boolean;
  subject_dx_ftd: boolean;
  subject_dx_pdmci: boolean;
  subject_dx_psp: boolean;
  subject_dx_cbd: boolean;
}) => ({
  subject_dx_normal: { label: "Normal Control", checked: subject_dx_normal },
  subject_dx_mci: { label: "MCI", checked: subject_dx_mci },
  subject_dx_ad: { label: "AD", checked: subject_dx_ad },
  subject_dx_dlb: { label: "DLB", checked: subject_dx_dlb },
  subject_dx_pdd: { label: "PDD", checked: subject_dx_pdd },
  subject_dx_ftd: { label: "FTD", checked: subject_dx_ftd },
  subject_dx_pdmci: { label: "PDMCI", checked: subject_dx_pdmci },
  subject_dx_psp: { label: "PSP", checked: subject_dx_psp },
  subject_dx_cbd: { label: "CBD", checked: subject_dx_cbd },
});

export const CHECK_OPTIONS_PROCEDURES_MAP_PET_TAU = ({ require_pet_tau }: { require_pet_tau: boolean }) => ({
  require_pet_tau: { label: "PET Imaging Tau", checked: require_pet_tau },
});

export const CHECK_OPTIONS_PROCEDURES_MAP_PET_AMYLOID = ({
  require_pet_amyloid,
}: {
  require_pet_amyloid: boolean;
}) => ({
  require_pet_amyloid: { label: "PET Imaging Amyloid", checked: require_pet_amyloid },
});

export const CHECK_OPTIONS_PROCEDURES_MAP = ({
  require_blood_work,
  require_neuropsych_testing,
  require_lumbar_puncture,
  require_skin_biopsy,
}: {
  require_blood_work: boolean;
  require_neuropsych_testing: boolean;
  require_lumbar_puncture: boolean;
  require_skin_biopsy: boolean;
}) => ({
  require_blood_work: { label: "Blood Work", checked: require_blood_work },
  require_neuropsych_testing: {
    label: "Neuropsych Testing",
    checked: require_neuropsych_testing,
  },
  require_lumbar_puncture: {
    label: "Lumbar Puncture",
    checked: require_lumbar_puncture,
  },
  require_skin_biopsy: { label: "Skin Biopsy", checked: require_skin_biopsy },
});

export const CHECK_OPTIONS_PROCEDURES_MAP_MRI = ({ require_mri }: { require_mri: boolean }) => ({
  require_mri: { label: "MRI", checked: require_mri },
});

export const CHECK_OPTIONS_PROCEDURES_MAP_BRAIN = ({ require_brain_autopsy }: { require_brain_autopsy: boolean }) => ({
  require_brain_autopsy: { label: "Brain Autopsy", checked: require_brain_autopsy },
});

export const CHECK_OPTIONS_PROCEDURES_MAP_PWV = ({ require_pwv }: { require_pwv: boolean }) => ({
  require_pwv: { label: "PWV", checked: require_pwv },
});

export const CHECK_OPTIONS_PROCEDURES_MAP_OTHER = ({ require_other }: { require_other: boolean }) => ({
  require_other: { label: "Other", checked: require_other },
});

export const CHECK_STAFF_CHARACTERISTICS_MAP = ({
  is_active,
  has_clinician,
  is_from_ucsd,
  is_from_adrc,
  is_promotora,
}: {
  is_active: boolean;
  has_clinician: boolean;
  is_from_ucsd: boolean;
  is_from_adrc: boolean;
  is_promotora: boolean;
}) => ({
  is_active: { label: "Active", checked: is_active },
  has_clinician: { label: "Clinician", checked: has_clinician },
  is_from_ucsd: { label: "UCSD", checked: is_from_ucsd },
  is_from_adrc: { label: "ADRC", checked: is_from_adrc },
  is_promatora: { label: "Promotora", checked: is_promotora },
});

export const CHECK_STATUS_REGISTRY_MAP = ({
  consents_homebound,
  demographic_access_to_transportation,
  demographic_agree_to_release_address_to_driver,
}: {
  consents_homebound: boolean;
  demographic_access_to_transportation: boolean;
  demographic_agree_to_release_address_to_driver: boolean;
}) => ({
  consents_homebound: { label: "Homebound", checked: consents_homebound },
  demographic_access_to_transportation: {
    label: "No Transportation",
    checked: demographic_access_to_transportation,
  },
  demographic_agree_to_release_address_to_driver: {
    label: "Agree to release address to driver",
    checked: demographic_agree_to_release_address_to_driver,
  },
});

export const CHECK_STATUS_REGISTRY_NON_ADRC_AUTOPSY_MAP = ({ non_adc_autopsy }: { non_adc_autopsy: boolean }) => ({
  non_adc_autopsy: { label: "non-ADRC Autopsy", checked: non_adc_autopsy },
});

export const CHECK_HAS_DIFFERENT_MAILING_ADDRESS_MAP = ({
  has_diff_mailing_address,
}: {
  has_diff_mailing_address: boolean;
}) => ({
  has_different_mailing_address: {
    label: "",
    checked: has_diff_mailing_address,
  },
});

export const ENUM_STATES_ABBREV = {
  0: "State",
  1: "AL",
  2: "AK",
  3: "AZ",
  4: "AR",
  5: "CA",
  6: "CO",
  7: "CT",
  8: "DE",
  9: "FL",
  10: "GA",
  11: "HI",
  12: "ID",
  13: "IL",
  14: "IN",
  15: "IA",
  16: "KS",
  17: "KY",
  18: "LA",
  19: "ME",
  20: "MD",
  21: "MA",
  22: "MI",
  23: "MN",
  24: "MS",
  25: "MO",
  26: "MT",
  27: "NE",
  28: "NV",
  29: "NH",
  30: "NJ",
  31: "NM",
  32: "NY",
  33: "NC",
  34: "ND",
  35: "OH",
  36: "OK",
  37: "OR",
  38: "PA",
  39: "RI",
  40: "SC",
  41: "SD",
  42: "TN",
  43: "TX",
  44: "UT",
  45: "VT",
  46: "VA",
  47: "WA",
  48: "WV",
  49: "WI",
  50: "WY",
};

export const ENUM_COMBO_YES_NO_UNKNOWN = {
  0: "",
  1: "No",
  2: "Yes",
  9: "Unknown",
} as const;

export const REPORT_BUTTONS_SUBJECTS = {
  "Beata's Scheduling Query": "",
  Algorithm: "",
  "Autopsy Consents": "",
  "LP List": "",
  "MRI List": "",
  "PET List": "",
  "Neuros not at SDSC": "",
  "Referrals": "",
} as const;

export const REPORT_BUTTONS_MAILING = {
  "Mailing List English Labels": "",
  "Mailing List Spanish Labels": "",
  "Mailing List English": "",
  "Mailing List Spanish": "",
  "Email List - Active \n consent_contact=Yes \n longitudinal_active=Yes": "",
  "Email List \n consent_contact=Yes": "",
  "Email List (Eblasts) \n consent_contact=Yes \n eblasts_OK=Yes": "",
  "Email List (Trials Ready) \n consent_contact=Yes \n eblasts_OK=Yes\n longitudinal_active=No": "",
  "Email List \n Professional Contacts": "",
  tbl_subject_contacts_list: "",
} as const;

export const REPORT_QA = {
  "Procedure Compliance": "/subject-reports/procedure-compliance",
} as const;

export const REG_CHECKS = {
  t_moca: "^(1?\\d|2[012])$",
  moca_mis: "^(\\d|1[012345])$",
  mmse: "^([12]?\\d|30)$",
  moca: "^([12]?\\d|30)$",
  education_level: "^(0|[1-9]\\d*)$",
};

export enum contactMethodType {
  other = 0,
  call = 1,
  email = 2,
}
