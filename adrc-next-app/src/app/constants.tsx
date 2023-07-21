export const MAIN_LINKS = [
  { "Professional Contacts": "./staff" },
  { Protocols: "./protocols" },
  {
    Subjects: "./subjects",
    "Map Subjects": "#",
    "Hispanic Subjects": "#",
    "DWS - Pam Only": "#",
  },
  {
    "IT Assets": "#",
    "IT Assets - List": "#",
    "Report Bugs or Suggest Improvements": "#",
  },
];
export const MAIN_PAGES = ["Home", "Protocols", "Subjects", "Staff"] as const;

export const SUBJECT_TABS = [
  "Contacts",
  "Demographics",
  "Congitive Hx",
  "Medical Hx",
  "📖 CONSENTS",
  "📖 STATUS",
  "📖 VISITS",
  "📖 SCORES-BBL",
  "📖 LAB/TESTING",
  "Protocols Assigned",
  "Recruitment",
] as const;

export const PROTOCOL_TABS = ["Protocol Data", "Protocol Subjects"] as const;

export type ALLOWED_MAIN_PAGES = (typeof MAIN_PAGES)[number];
export type ALLOWED_SUBJECT_TABS = (typeof SUBJECT_TABS)[number];
export type ALLOWED_PROTOCOL_TABS = (typeof PROTOCOL_TABS)[number];
