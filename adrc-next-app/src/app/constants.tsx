const base_url = "http://localhost:8080"
export const endpoints = {
  subjects: `${base_url}/subject`,
  med_records: `${base_url}/med_record`,
  protocols: `${base_url}/protocol`
}

export const qualtrics_url = "https://ucsd.co1.qualtrics.com/jfe/form/SV_ewZHJEaRnem9gl7"

export function PlaceholderComponent({ }: {}): React.JSX.Element {
  return (
    <section className="justify-center bg-slate-300 m-5">
      <div className="text-center">Placeholder Component</div>
    </section>
  );
}

export const MAIN_PAGES = {
  Home: "/",
  Protocols: "/protocols",
  Subjects: "/subjects",
  "Professional Contacts": "/staff",
  "Subject Reports": "#",
  Administration: "#",
} as const;

export type ALLOWED_MAIN_PAGES = keyof typeof MAIN_PAGES;

export const ENUM_YES_NO = {
  0: "",
  1: "Yes",
  2: "No"
}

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
}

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
}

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
}

export const ENUM_PROTOCOL_STATUS = {
  0: "",
  1: "Active",
  2: "Closed",
  3: "Pending"
}

export const ENUM_PLACEHOLDER = {
  0: ""
}


export const RADIO_OPTIONS_DIAGNOSIS = [
  "Normal Control",
  "MCI",
  "AD",
  "DLB",
  "PDD",
  "FTD",
  "PDMCI",
  "PSP",
  "CBD",
];

export const CHECK_OPTIONS_LANGUAGE = [
  "English Only",
  "Spanish Only",
  "Bilingual (English/Spanish)",
];

export const CHECK_OPTIONS_PROCEDURES = [
  "Blood Work",
  "MRI",
  "Neuropsych Testing",
  "Lumbar Puncture",
  "PET Imaging Tau",
  "PET Imaging Amyloid",
  "Skin Biopsy",
  "Brain Autopsy",
];

export const CHECK_STAFF_CHARACTERISTICS = [
  "Active",
  "Physician",
  "UCSD",
  "ADRC",
  "Promatora"
]

export const LANGUAGES = [
  "English",
  "Spanish",
  "Bilingual"
] as const;

export type Language = typeof LANGUAGES[number]

export const STATES_ABBREV_LIST = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY']