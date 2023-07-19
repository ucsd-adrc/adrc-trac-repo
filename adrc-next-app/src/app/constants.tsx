export const MAIN_PAGES = ["Protocols", "Subjects", "Staff"] as const;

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

export type ALLOWED_SUBJECT_TABS = (typeof SUBJECT_TABS)[number];
export type ALLOWED_MAIN_PAGES = (typeof MAIN_PAGES)[number];
