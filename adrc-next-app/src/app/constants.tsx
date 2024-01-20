import { CellContext } from "@tanstack/react-table"
import Link from 'next/link'

const BASE_URL = "http://localhost:8080"
export const ENDPOINTS = {
  subjects: `${BASE_URL}/subject`,
  med_records: `${BASE_URL}/med_record`,
  protocols: `${BASE_URL}/protocol`,
  protocol_info: `${BASE_URL}/protocol_info`,
  staff: `${BASE_URL}/staff`,
  subject_referred: `${BASE_URL}/subject_referred`,
  subject_demographic: `${BASE_URL}/subject_demographics`,
  subject_recruitment: `${BASE_URL}/subject_recruitment`,
  subject_medical: `${BASE_URL}/subject_medical`,
  contacts: `${BASE_URL}/contacts`,
} as const

export const QUALTRICS_URL = "https://ucsd.co1.qualtrics.com/jfe/form/SV_ewZHJEaRnem9gl7"

export function PlaceholderComponent({ }: {}): React.JSX.Element {
  return (
    <section className="justify-center bg-slate-300 m-5">
      <div className="text-center">Placeholder Component</div>
    </section>
  )
}

export const DateCell = <T extends unknown>(info: CellContext<T, unknown>) => {
  return (<input
    title={info.column.columnDef.header as string}
    type='date'
    defaultValue={info.getValue() as string}
  />);
}

export const LinkCell = <T extends unknown>(info: CellContext<T, unknown>) => {
  const link = info.getValue() as string
  return <Link href={link ? link : "#"} className="flex btn border-gray-300 py-1">
    👓
  </Link>
}

export type SubjReferredData = {
  id: number,
  create_date: string,
  create_by: string,
  subject_id: number,
  protocol_id: number,
  protocol_title: string,
  protocol_key: string,
  subject_referred_status_id: number,
  subject_referred_status_date: string,
  subject_referred_status_reason: string,
  subject_referred_status_comment: string,
  first_name: string,
  last_name: string,
  regtry_id: number,
  initial_contact_date: string,
  recruitment_referral_source_id: number,
  recruitment_referring_physician_name: string,
  demographic_hispanic: string,
  demographic_primary_language: string,
  last_dx: string,
  contact_dx: string,
}

export type SubjectDemographics = {
  id: number,
  create_date?: string,
  create_by: string,
  dob?: string,
  age: number 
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

export const MAIN_PAGES = {
  Home: "/",
  Protocols: "/protocols",
  Subjects: "/subjects",
  "Professional Contacts": "/staff",
  "Subject Reports": "/subject-reports",
  Administration: "/administration",
} as const

export type ALLOWED_MAIN_PAGES = keyof typeof MAIN_PAGES

export const ENUM_YES_NO = {
  0: "",
  1: "Yes",
  2: "No"
} as const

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
} as const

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
  11: "Resource Referral Request"
} as const

export const ENUM_FACILITATING_PROGRAM = {
  0: "",
  1: "Meet and Greet",
  2: "QOL-activity program",
  3: "QOL-support group",
  4: "Memory Screening - La Jolla",
  5: "Memory Screening - Off Site",
  6: "SMART",
  7: "MAP",
  8: "UCSD Memory Clinic"
} as const

export const ENUM_PROTOCOL_STATUS = {
  0: "",
  1: "Active",
  2: "Closed",
  3: "Pending"
} as const

export const ENUM_SCANNER_TYPE = {
  0: "",
  1: "1.5",
  2: "3T"
} as const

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
  34: "Vivoryon Therapeutics"
} as const

export const ENUM_PLACEHOLDER = {
  0: ""
} as const

export const RADIO_ADRC_ENROLL_IS_NECESSARY_MAP = ({
  adrc_enroll_is_necessary,
}: {
  adrc_enroll_is_necessary: boolean
}
) => ({
  "adrc_enroll_is_necessary": [
    { label: "Yes", value: 1, checked: adrc_enroll_is_necessary },
    { label: "No", value: 0, checked: !adrc_enroll_is_necessary },
  ],
})

export const CHECK_OPTIONS_CONTACTS_LIVE_ALONE_MAP = ({
  subject_contact_live_alone,
} : {
  subject_contact_live_alone: boolean,
}) => ({
  "subject_contact_live_alone": { label: "Check if living with subject", checked: subject_contact_live_alone },
})

export const CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP = ({
  subject_contact_email_blast,
} : {
  subject_contact_email_blast: boolean,
}) => ({
  "subject_contact_email_blast": { label: "Email Blast OK?", checked: subject_contact_email_blast },
})

export const CHECK_OPTIONS_CONTACTS_AUTOPSY_MAP = ({
  autopsy_contact,
} : {
  autopsy_contact: boolean,
}) => ({
  "autopsy_contact": { label: "Autopsy Contact", checked: autopsy_contact },
})

export const CHECK_OPTIONS_EXCLUDE_MAP = ({
  exclude_all_protocols,
}: {
  exclude_all_protocols: boolean
}) => ({
  "exclude_all_protocols": { label: "", checked: exclude_all_protocols}
})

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
  subject_dx_normal: boolean,
  subject_dx_mci: boolean,
  subject_dx_ad: boolean,
  subject_dx_dlb: boolean,
  subject_dx_pdd: boolean,
  subject_dx_ftd: boolean,
  subject_dx_pdmci: boolean,
  subject_dx_psp: boolean,
  subject_dx_cbd: boolean,
}) => ({
  "subject_dx_normal": { label: "Normal Control", checked: subject_dx_normal },
  "subject_dx_mci": { label: "MCI", checked: subject_dx_mci },
  "subject_dx_ad": { label: "AD", checked: subject_dx_ad },
  "subject_dx_dlb": { label: "DLB", checked: subject_dx_dlb },
  "subject_dx_pdd": { label: "PDD", checked: subject_dx_pdd },
  "subject_dx_ftd": { label: "FTD", checked: subject_dx_ftd },
  "subject_dx_pdmci": { label: "PDMCI", checked: subject_dx_pdmci },
  "subject_dx_psp": { label: "PSP", checked: subject_dx_psp },
  "subject_dx_cbd": { label: "CBD", checked: subject_dx_cbd },
})

export const CHECK_OPTIONS_LANGUAGE_MAP = ({
  subject_lang_english,
  subject_lang_spanish,
  subject_lang_bilingual,
}: {
  subject_lang_english: boolean,
  subject_lang_spanish: boolean,
  subject_lang_bilingual: boolean,
}
) => ({
  "subject_lang_english": { label: "English Only", checked: subject_lang_english },
  "subject_lang_spanish": { label: "Spanish Only", checked: subject_lang_spanish },
  "subject_lang_bilingual": { label: "Bilingual (English/Spanish)", checked: subject_lang_bilingual },
})

export const CHECK_OPTIONS_PROCEDURES_MAP = ({
  require_blood_work,
  require_mri,
  require_neuropsych_testing,
  require_lumbar_puncture,
  require_pet_tau,
  require_pet_amyloid,
  require_skin_biopsy,
  require_brain_autopsy,
}: {
  require_blood_work: boolean,
  require_mri: boolean,
  require_neuropsych_testing: boolean,
  require_lumbar_puncture: boolean,
  require_pet_tau: boolean,
  require_pet_amyloid: boolean,
  require_skin_biopsy: boolean,
  require_brain_autopsy: boolean,
}) => ({
  "require_blood_work": { label: "Blood Work", checked: require_blood_work },
  "require_mri": { label: "MRI", checked: require_mri },
  "require_neuropsych_testing": { label: "Neuropsych Testing", checked: require_neuropsych_testing },
  "require_lumbar_puncture": { label: "Lumbar Puncture", checked: require_lumbar_puncture },
  "require_pet_tau": { label: "PET Imaging Tau", checked: require_pet_tau },
  "require_pet_amyloid": { label: "PET Imaging Amyloid", checked: require_pet_amyloid },
  "require_skin_biopsy": { label: "Skin Biopsy", checked: require_skin_biopsy },
  "require_brain_autopsy": { label: "Brain Autopsy", checked: require_brain_autopsy },
})

export const CHECK_STAFF_CHARACTERISTICS_MAP = ({
  is_active,
  is_physician,
  is_ucsd,
  is_adrc,
  is_promatora,
}: {
  is_active: boolean,
  is_physician: boolean,
  is_ucsd: boolean,
  is_adrc: boolean,
  is_promatora: boolean,
}) => ({
  "is_active": { label: "Active", checked: false },
  "is_physician": { label: "Physician", checked: false },
  "is_ucsd": { label: "UCSD", checked: false },
  "is_adrc": { label: "ADRC", checked: false },
  "is_promatora": { label: "Promatora", checked: false },
})

export const CHECK_STATUS_REGISTRY_MAP = ({
  is_homebound,
  is_notransportation,
  is_agree_to_release_address,
}: {
  is_homebound: boolean,
  is_notransportation: boolean,
  is_agree_to_release_address: boolean,
}) => ({
  "is_homebound": { label: "Homebound", checked: false },
  "is_notransportation": { label: "No Transportation", checked: false },
  "is_agree_to_release_address": { label: "Agree to release address to driver", checked: false },
})

export const LANGUAGES = [
  "English",
  "Spanish",
  "Bilingual"
] as const

export type Language = typeof LANGUAGES[number]

export const ENUM_STATES_ABBREV = {
  0: '',
  1: 'AL',
  2: 'AK',
  3: 'AZ',
  4: 'AR',
  5: 'CA',
  6: 'CO',
  7: 'CT',
  8: 'DE',
  9: 'FL',
  10: 'GA',
  11: 'HI',
  12: 'ID',
  13: 'IL',
  14: 'IN',
  15: 'IA',
  16: 'KS',
  17: 'KY',
  18: 'LA',
  19: 'ME',
  20: 'MD',
  21: 'MA',
  22: 'MI',
  23: 'MN',
  24: 'MS',
  25: 'MO',
  26: 'MT',
  27: 'NE',
  28: 'NV',
  29: 'NH',
  30: 'NJ',
  31: 'NM',
  32: 'NY',
  33: 'NC',
  34: 'ND',
  35: 'OH',
  36: 'OK',
  37: 'OR',
  38: 'PA',
  39: 'RI',
  40: 'SC',
  41: 'SD',
  42: 'TN',
  43: 'TX',
  44: 'UT',
  45: 'VT',
  46: 'VA',
  47: 'WA',
  48: 'WV',
  49: 'WI',
  50: 'WY',
}

export const ENUM_COMBO_YES_NO_UNKNOWN_MED_HX = {
  0: '',
  1: 'No',
  2: 'Yes',
  3: 'Yes, within past year',
  4: 'Yes, more than year ago',
  9: 'Unknown',
} as const

export const ENUM_COMBO_YES_NO_UNKNOWN = {
  0: '',
  1: 'No',
  2: 'Yes',
  9: 'Unknown',
} as const

export const ENUM_GENDER_OPTIONS = {
  0: 'Select Gender',
  2: "Woman",
  1: 'Man',
  3: 'Transgender Man',
  4: 'Transgender Woman',
  5: 'Non-binary/genderqueer',
  6: 'Two-Spirit (If you are AIAN)',
  7: 'I use a different term',
  8: 'Don\'t Know',
  9: 'Prefer not to answer'
};

export const ENUM_MARITAL_STATUS = {
  0: 'Select Martial Status',
  1: 'Single',
  2: 'Married'
}

export const ENUM_VETERAN_STATUS = {
  0: 'Select Veteran Status',
  1: 'Yes',
  2: 'No'
}

export const ENUM_RACE = {
  0: 'Select Race',
  1: 'Caucasian',
  2: 'African American',
  3: 'Hispanic or Latino',
  4: 'Asian',
  5: 'Native American',
  6: 'Middle Eastern',
  7: 'Pacific Islander',
}

export const ENUM_YES_NO_SELECT = {
  0: 'Select',
  1: 'Yes',
  2: 'No'
}

export const ENUM_LANGUAGE = {
  0: 'Select Language',
  1: 'English',
  2: 'Spanish',
  3: 'French',
  4: 'German',
  5: 'Chinese'
}

export const ENUM_PROFICIENCY_OF_LANGUAGE = {
  0: 'Select Proficiency',
  1: 'Beginner',
  2: 'Intermediate',
  3: 'Advanced'
}
export const REPORT_BUTTONS_SUBJECTS = {
  "Beata\'s Scheduling Query": "",
  "Algorithm": "",
  "Autopsy Consents": "",
  "LP List": "",
  "MRI List": "",
  "PET List": "",
  "Neuros not at SDSC": "",
} as const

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
  "tbl_subject_contacts_list": "",
 } as const

export const ENUM_CONTACT_PREF_PHONE = {
  0: '',
  1: 'Home',
  2: 'Work',
  3: 'Mobile',
  4: 'Other',
} as const

export const ENUM_CONTACT_RELATIONSHIP = {
  0: '',
  1: 'Partner',
  2: 'Sibling',
  3: 'Other NON RELATIVE',
  4: 'Child',
  5: 'Other relative',
  6: 'Ex-spouse',
  7: 'Parent',
  8: 'Spouse',
  9: 'In-law',
} as const

export const ENUM_CONTACT_FACILITY_TYPE = {
  0: '',
  1: 'Independent Living',
  2: 'Assisted Living',
  3: 'SNF',
} as const
