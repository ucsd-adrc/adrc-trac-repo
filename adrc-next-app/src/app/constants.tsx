import { AuthLevelTypes } from "@/lib/types";

export const QUALTRICS_URL = "https://ucsd.co1.qualtrics.com/jfe/form/SV_ewZHJEaRnem9gl7";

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
  mailing_list_hispanic: `${API_BASE_URL}/qry_mailing_list_hispanic`,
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
  staff_location: "combo_staff_location",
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

export const ENUM_REFERRED_STATUS = {
  0: "",
  1: "Accepted",
  2: "Pending",
  3: "Excluded",
  4: "Declined",
  5: "Referred",
  6: "Enrolled",
  7: "Unknown",
  8: "Completed",
  9: "Scheduled",
  10: "ScreenFail",
} as const;

export const ENUM_REFERRAL_SRC = {
  0: "",
  1: "Health Care Provider",
  2: "Health Association (e.g., Alzheimer's Association, Alzheimer's San Diego, Southern Caregiver Resource Center)",
  3: "ADRC Media (e.g. Website, Social Media, Newsletter, Ad)",
  4: "non-ADRC Media (e.g. TV, newspaper, radio)",
  5: "Community Event (e.g., Memory Screening Day, Health Fair, Education Program)",
  6: "ADRC Paricipant",
  7: "Promotores",
  8: "Other Research Study",
  9: "Refresh Outreach",
  10: "Other",
  11: "Resource Referral Request",
} as const;

export const ENUM_FACILITATING_PROGRAM = {
  0: "",
  1: "Meet and Greet",
  2: "QOL-activity program",
  3: "QOL-support group",
  4: "Memory Screening - La Jolla",
  5: "Memory Screening - Off Site",
  6: "SMART",
  7: "MAP",
  8: "UCSD Memory Clinic",
} as const;

export const ENUM_PROTOCOL_STATUS = {
  0: "",
  1: "Active",
  2: "Closed",
  3: "Pending",
} as const;

export const ENUM_SCANNER_TYPE = {
  0: "",
  1: "1.5",
  2: "3T",
} as const;

export const ENUM_SCANNER_LOCATION = {
  0: "",
  1: "Keck",
  2: "ACTRI",
  3: "UCSD Health Outpatient MRI: Dickinson",
} as const;

export const ENUM_FUNDING_SRC = {
  0: "",
  1: "ADCS",
  2: "ADRC pilot",
  3: "ADRC Pilot Award",
  4: "Alzheimer's Association",
  5: "Avanir pharma",
  6: "CHIME grant",
  7: "CIRM",
  8: "K24 grant",
  9: "Merck",
  10: "MJFF",
  11: "NIA",
  12: "NIA R01",
  13: "NIARO1",
  14: "NIH",
  15: "NIH-NIA",
  16: "NIH/ADCS",
  17: "NIH/NIA",
  18: "NIH/NIDCD",
  19: "NIMH",
  20: "NINDS",
  21: "NINDS-Cleveland clinic",
  22: "private donor",
  23: "siddell kagan foundation",
  24: "state of CA Public Health",
  25: "Teva Pharmaceuticals",
  26: "UCSD CTRI",
  27: "UCSD MEG Center RADMEG1",
  28: "UCSD-LJI Program in Immunology Grant",
  29: "UCSF",
  30: "VA Clinical Science R&D",
  31: "VA Merit",
  32: "VERASCI",
  33: "Veterans Affairs",
  34: "Vivoryon Therapeutics",
} as const;

export const ENUM_COGNITIVE_SOURCE = {
  0: "",
  1: "Interviewer Impression",
  2: "Memory Screening Day-General",
  3: "Memory Screening Day-PD",
  4: "Memory Screening Day-SMART",
  5: "Memory Screening Day-Spanish",
  6: "Outside Medical Records",
} as const;

export const ENUM_COGNITIVE_CLINICAL_IMPRESSION = {
  0: "",
  1: "Prob AD",
  2: "CBDG",
  3: "Posterior Cortical Atrophy",
  4: "FTD",
  5: "LBD",
  6: "PD",
  7: "PPA",
  8: "Vascular Dementia",
  9: "Dementia (unspecified)",
  10: "MCI",
  11: "Possible Decline",
  12: "Likely Decline",
  13: "Depression",
  14: "Normal",
  15: "Other",
  16: "Downs Syndrome",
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

export const CHECK_OPTIONS_CONTACTS_LIVE_WITH_SUBJECT_MAP = ({
  subject_contact_live_with_subject,
}: {
  subject_contact_live_with_subject: boolean;
}) => ({
  live_with_subject: { label: "", checked: subject_contact_live_with_subject },
});

export const CHECK_OPTIONS_CONTACTS_LIVE_ALONE_MAP = ({
  subject_contact_live_alone,
}: {
  subject_contact_live_alone: boolean;
}) => ({
  live_alone: { label: "", checked: subject_contact_live_alone },
});

export const CHECK_OPTIONS_CONTACTS_PHONE_PRIMARY_MOBILE = ({
  phone_primary_mobile,
}: {
  phone_primary_mobile: boolean;
}) => ({
  phone_primary_mobile: { label: "", checked: phone_primary_mobile },
});

export const CHECK_OPTIONS_CONTACTS_PHONE_ALT_MOBILE = ({ phone_alt_mobile }: { phone_alt_mobile: boolean }) => ({
  phone_alt_mobile: { label: "", checked: phone_alt_mobile },
});

export const CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP = ({
  subject_contact_email_blast,
}: {
  subject_contact_email_blast: boolean;
}) => ({
  include_in_email_blasts: { label: "", checked: subject_contact_email_blast },
});

export const CHECK_OPTIONS_CONTACTS_AUTOPSY_MAP = ({ autopsy_contact }: { autopsy_contact: boolean }) => ({
  autopsy_contact: { label: "", checked: autopsy_contact },
});

export const CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP = ({
  transfered_to_diff_adrc,
}: {
  transfered_to_diff_adrc: boolean;
}) => ({
  subject_status_adrc_xfer: {
    label: "Transfered to a different ADRC",
    checked: transfered_to_diff_adrc,
  },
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

export const CHECK_OPTIONS_LANGUAGE_MAP = ({
  subject_lang_english,
  subject_lang_spanish,
  subject_lang_bilingual,
}: {
  subject_lang_english: boolean;
  subject_lang_spanish: boolean;
  subject_lang_bilingual: boolean;
}) => ({
  subject_lang_english: {
    label: "English Only",
    checked: subject_lang_english,
  },
  subject_lang_spanish: {
    label: "Spanish Only",
    checked: subject_lang_spanish,
  },
  subject_lang_bilingual: {
    label: "Bilingual (English/Spanish)",
    checked: subject_lang_bilingual,
  },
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
  is_homebound,
  is_notransportation,
  is_agree_to_release_address,
}: {
  is_homebound: boolean;
  is_notransportation: boolean;
  is_agree_to_release_address: boolean;
}) => ({
  is_homebound: { label: "Homebound", checked: is_homebound },
  is_notransportation: {
    label: "No Transportation",
    checked: is_notransportation,
  },
  is_agree_to_release_address: {
    label: "Agree to release address to driver",
    checked: is_agree_to_release_address,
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

export const LANGUAGES = ["English", "Spanish", "Bilingual"] as const;

export type Language = (typeof LANGUAGES)[number];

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

export const ENUM_COMBO_YES_NO_UNKNOWN_MED_HX = {
  0: "",
  1: "No",
  2: "Yes",
  3: "Yes, within past year",
  4: "Yes, more than year ago",
  9: "Unknown",
} as const;

export const ENUM_COMBO_YES_NO_UNKNOWN = {
  0: "",
  1: "No",
  2: "Yes",
  9: "Unknown",
} as const;

export const ENUM_COMBO_AGREE_TO_OUTSIDE_STUDIES = {
  0: "",
  1: "No",
  2: "Yes",
  3: "ADRC-like STUDIES ONLY",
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

export const ENUM_COMBO_STAFF_TYPE = {
  1: "Unknown",
  2: "ADRC-Staff",
  3: "ADRC-Student",
  4: "Non-ADRC",
  5: "Diener",
  6: "Consultant",
  7: "Promotora",
  8: "Community Partner",
  9: "ADRC-related P.I",
} as const;

const DefaultLocationInfo = {
  suite: "",
  room_no: "",
  description: "",
  sort_order: 0,
};
type LocationInfo = typeof DefaultLocationInfo;

export const ENUM_COMBO_LOCATION: { [key: number]: LocationInfo } = {
  0: { suite: "", room_no: "", description: "", sort_order: 0 },
  1: {
    suite: "C129",
    room_no: "Reception",
    description: "Front Desk",
    sort_order: 0,
  },
  2: {
    suite: "C129",
    room_no: "200",
    description: "Social Work",
    sort_order: 0,
  },
  3: {
    suite: "C129",
    room_no: "201",
    description: "Clinical Trial",
    sort_order: 0,
  },
  4: {
    suite: "C129",
    room_no: "202",
    description: "Psychometry",
    sort_order: 0,
  },
  5: {
    suite: "C129",
    room_no: "203",
    description: "Psychometry",
    sort_order: 0,
  },
  6: {
    suite: "C129",
    room_no: "204",
    description: "Psychometry",
    sort_order: 0,
  },
  7: { suite: "C129", room_no: "205", description: "Exam Room", sort_order: 0 },
  8: { suite: "C129", room_no: "206", description: "Exam Room", sort_order: 0 },
  9: {
    suite: "C129",
    room_no: "207",
    description: "IT Server Room",
    sort_order: 0,
  },
  10: { suite: "C129", room_no: "208", description: "", sort_order: 0 },
  11: { suite: "C129", room_no: "209", description: "", sort_order: 0 },
  12: { suite: "C129", room_no: "210", description: "", sort_order: 0 },
  13: {
    suite: "C129",
    room_no: "211",
    description: "Exam Room",
    sort_order: 0,
  },
  14: {
    suite: "C129",
    room_no: "212",
    description: "File Room #1",
    sort_order: 0,
  },
  15: {
    suite: "C129",
    room_no: "213",
    description: "Exam Room",
    sort_order: 0,
  },
  16: { suite: "C129", room_no: "214", description: "", sort_order: 0 },
  17: {
    suite: "C129",
    room_no: "215",
    description: "File Room #2",
    sort_order: 0,
  },
  18: { suite: "C129", room_no: "216", description: "Lab #1", sort_order: 0 },
  19: {
    suite: "C129",
    room_no: "217",
    description: "Exam Room",
    sort_order: 0,
  },
  20: {
    suite: "C129",
    room_no: "218",
    description: "Conference Room",
    sort_order: 0,
  },
  21: {
    suite: "C129",
    room_no: "219",
    description: "Social Work",
    sort_order: 0,
  },
  22: { suite: "C129", room_no: "220", description: "Storage", sort_order: 0 },
  23: { suite: "C129", room_no: "221", description: "", sort_order: 0 },
  24: { suite: "C129", room_no: "222", description: "", sort_order: 0 },
  25: { suite: "C129", room_no: "300", description: "", sort_order: 0 },
  26: { suite: "C129", room_no: "301", description: "", sort_order: 0 },
  27: { suite: "C129", room_no: "302", description: "", sort_order: 0 },
  28: { suite: "C129", room_no: "303", description: "", sort_order: 0 },
  29: { suite: "C129", room_no: "304", description: "", sort_order: 0 },
  30: { suite: "C129", room_no: "305", description: "", sort_order: 0 },
  31: {
    suite: "C129",
    room_no: "P #1",
    description: "Public - Kitchen",
    sort_order: 0,
  },
  32: {
    suite: "C129",
    room_no: "P #2",
    description: "Public - Near 210",
    sort_order: 0,
  },
  33: {
    suite: "C129",
    room_no: "P #3",
    description: "(closed) Public - Near 300",
    sort_order: 0,
  },
  34: {
    suite: "C129",
    room_no: "P #4",
    description: "Public - Near 216",
    sort_order: 0,
  },
  35: { suite: "C119", room_no: "101", description: "", sort_order: 0 },
  36: { suite: "C119", room_no: "102", description: "", sort_order: 0 },
  37: { suite: "C119", room_no: "103", description: "", sort_order: 0 },
  38: { suite: "C119", room_no: "104", description: "", sort_order: 0 },
  39: { suite: "C119", room_no: "105", description: "", sort_order: 0 },
  40: {
    suite: "C119",
    room_no: "P #1",
    description: "Public - Common Area",
    sort_order: 0,
  },
  41: {
    suite: "B109",
    room_no: "101",
    description: "Conference Room",
    sort_order: 0,
  },
  42: { suite: "B109", room_no: "102", description: "", sort_order: 0 },
  43: { suite: "B109", room_no: "103", description: "", sort_order: 0 },
  44: { suite: "B109", room_no: "104", description: "", sort_order: 0 },
  45: { suite: "B109", room_no: "105", description: "", sort_order: 0 },
  46: { suite: "B109", room_no: "106", description: "", sort_order: 0 },
  47: { suite: "Home", room_no: "Home", description: "Home", sort_order: 0 },
  48: {
    suite: "C129",
    room_no: "L #1",
    description: "Lobby - Front Entrance",
    sort_order: 0,
  },
  50: { suite: "C212", room_no: "HML", description: "HML", sort_order: 0 },
} as const;
export const ENUM_CONTACT_PREF_PHONE = {
  0: "",
  1: "Home",
  2: "Work",
  3: "Mobile",
  4: "Other",
} as const;

export const ENUM_CONTACT_RELATIONSHIP = {
  0: "",
  1: "Partner",
  2: "Sibling",
  3: "Other NON RELATIVE",
  4: "Child",
  5: "Other relative",
  6: "Ex-spouse",
  7: "Parent",
  8: "Spouse",
  9: "In-law",
} as const;

export const ENUM_CONTACT_FACILITY_TYPE = {
  0: "",
  1: "Independent Living",
  2: "Assisted Living",
  3: "SNF",
} as const;

export const ENUM_CONSENT_VERS = {
  1: "HRPP 08001 2 Version 0",
  2: "HRPP 08001 2 Version 1 (April 2016)",
  5: "HRPP 08001 2 Version 2 (September 2016)",
  6: "HRPP 08001 2 Version 3 (March 2017)",
  7: "HRPP 1 70957 V1 (June 2017)",
} as const;

export const ENUM_COMBO_YES_NO_MAYBE = {
  0: "No",
  1: "Yes",
  3: "Maybe",
  4: "Unknown",
};

export const ENUM_COMBO_TRANSFER = {
  0: "",
  1: "Transferred to",
  2: "Transferred from",
};

export const ENUM_COMBO_YES_NO_NA = {
  0: "No",
  1: "Yes",
  2: "N/A",
};

export const ENUM_COMBO_FEEDBACK_LETTER_SENT = {
  0: "No",
  1: "Yes",
  4: "Unknown",
  5: "Ready",
};

export const ENUM_VISITS_COMP_MADE = {
  0: "Accepted",
  1: "Rejected",
};

export const ENUM_CONTACTS_SALUTATION = {
  0: "",
  1: "Mr.",
  2: "Mrs.",
  3: "Ms.",
  4: "Dr.",
};

export const ENUM_COORDINATOR_LOCATION = {
  0: "La Jolla ADRC",
  1: "Home",
  2: "non-ADRC Facility",
  3: "South Bay Clinic (in-person)",
  4: "Remote Telephone",
  5: "Remote Zoom",
  6: "Other",
};

export const ENUM_MD_LOCATION = {
  0: "La Jolla ADRC",
  1: "Home",
  2: "non-ADRC Facility",
  3: "South Bay B8 only",
  4: "South Bay NAS (Zoom)",
  5: "Other Remote Zoom",
  6: "No Neurology Exam / B8",
};

export const ENUM_PSYCH_LOCATION = {
  0: "La Jolla",
  1: "South Bay",
  2: "Home",
  3: "In person-other",
  4: "Remote Telephone",
  5: "Remote Zoom",
};

export const RANGE_CHECKS = {
  t_moca: { min: 0, max: 22 },
  moca_mis: { min: 0, max: 15 },
  mmse: { min: 0, max: 30 },
  moca: { min: 0, max: 30 },
  education_level: { min: 0, max: 20 },
};

export const REG_CHECKS = {
  t_moca: "^(1?\\d|2[012])$",
  moca_mis: "^(\\d|1[012345])$",
  mmse: "^([12]?\\d|30)$",
  moca: "^([12]?\\d|30)$",
  education_level: "^(0|[1-9]\\d*)$",
};
