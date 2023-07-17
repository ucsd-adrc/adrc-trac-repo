export const SUBJECT_TABS = [
  "Contacts",
  "Demographics",
  "Congitive Hx",
  "Medical Hx",
  "📖 CONSENTS",
  "📖 STATUS",
  "📖 VISITS",
  "📖 SCORES-BBL",
  "📖 LAB",
  "Protocols Assigned",
  "Recruitment",
  "MAP",
] as const;

export type ALLOWED_SUBJECT_TABS = (typeof SUBJECT_TABS)[number];
