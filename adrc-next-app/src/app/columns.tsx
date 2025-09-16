import { InputCell, LinkCell, DateCell } from "@/components/ui/Cells";
import { ColumnDef } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { MAIN_PAGES } from "./constants";
import {
  ComboEnumMap,
  LabLpData,
  LabMriData,
  LabPetData,
  LabPwvData,
  MedRecordData,
  SubjReferredData,
  VisitsData,
  ProtoAssignedData,
  CognitiveData,
  CommunicationsLogData,
} from "@/lib/types";
import { getClinicianName } from "@/lib/functions";
import { Tooltip } from "react-tooltip";
import { formatPhoneNumber } from "@/lib/utils";
import EntryHover from "@/components/ui/HoverText";
import { LabelsPDFButton } from "./(pages)/subjects/(longitudinal)/labelsPDF";

const dropdownStyle = "w-32 overflow-ellipsis";

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  }).format(date);
}

export function ProtocolSubjectColumns({
  combo_referral_src,
  combo_referred_status,
  subjectSearchList,
}: {
  subjectSearchList: { [key: number]: string };
} & ComboEnumMap): ColumnDef<SubjReferredData, ValueOf<SubjReferredData>>[] {
  return [
    {
      accessorKey: "subject_id",
      header: "Participant",
      accessorFn: (row) => {
        return subjectSearchList[row.subject_id];
      },
    },
    {
      accessorKey: "link",
      accessorFn: ({ subject_id }) => `${MAIN_PAGES.Participants}?id=${subject_id}`,
      header: "Link to Participant",
      cell: LinkCell,
    },
    {
      accessorKey: "subject_id_display",
      header: "TRACID #",
      accessorFn: (row) => row.subject_id,
    },
    {
      accessorKey: "adrc_long_id",
      header: "ADRC LONG ID #",
    },
    {
      accessorKey: "protocol_key",
      header: "Protocol Participant ID",
    },
    {
      accessorKey: "first_name",
      header: "First Name",
    },
    {
      accessorKey: "last_name",
      header: "Last Name",
    },
    {
      accessorKey: "initial_contact_date",
      header: "Initial Contact",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "hispanic",
      header: "Hispanic",
    },
    {
      accessorKey: "demographic_language_1",
      header: "Language",
    },
    {
      accessorKey: "last_dx",
      header: "Clinical Impression",
    },
    {
      accessorKey: "contact_dx",
      header: "ADRC Diagnosis",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "subject_referred_status_combo",
      header: "Status",
      cell: (info) => {
        const status = info.row.original.subject_referred_status_combo;
        return <EntryHover fullText={status} truncatedText={status} id={String(info.row.original.id + "-status")} />;
      },
    },
    {
      accessorKey: "subject_referred_status_date",
      header: "Status Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "subject_referred_status_reason",
      header: "Status Reason",
    },
    {
      accessorKey: "subject_referred_status_comment",
      header: "Status Comment",
    },
    {
      accessorKey: "referral_source_combo",
      header: "Referral Source",
    },
    {
      accessorKey: "referring_clinician_name",
      header: "Referring Clinician",
    },
  ];
}

export function ProtocolAssignedColumns({
  protocolTitleSearchList,
  combo_referral_src,
  combo_referred_status,
}: {
  protocolTitleSearchList: Map<number, string>;
} & ComboEnumMap): ColumnDef<ProtoAssignedData>[] {
  return [
    {
      accessorKey: "protocol_id",
      header: "Protocol",
      size: 300,
      accessorFn: (row) => {
        const protocolTitle = protocolTitleSearchList.get(row.protocol_id ?? 0) ?? "";
        return protocolTitle?.length > 20 ? `${protocolTitle?.slice(0, 20)}...` : protocolTitle;
      },
      cell: (info) => {
        const protocolTitle = protocolTitleSearchList.get(info.row.original.protocol_id ?? 0) ?? "";
        const truncatedTitle = protocolTitle?.length > 20 ? `${protocolTitle?.slice(0, 20)}...` : protocolTitle;
        return (
          <>
            <EntryHover
              fullText={protocolTitle}
              truncatedText={protocolTitle}
              id={String(info.row.original.id + "-protocol")}
            />
          </>
        );
      },
    },
    {
      accessorKey: "link",
      size: 20,
      accessorFn: ({ protocol_id }) => `${MAIN_PAGES.Protocols}?id=${protocol_id}`,
      header: "Link to Protocol",
      cell: LinkCell,
      meta: {
        inputType: "link",
        headerStyles: "py-1",
      },
    },
    {
      accessorKey: "referral_source_combo",
      header: "Referral Source",
    },
    {
      accessorKey: "consent_date",
      header: "Consent Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "subject_referred_status_date",
      header: "Status Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "subject_referred_status_combo",
      header: "Status",
      size: 300,
      cell: (info) => {
        const status = info.row.original.subject_referred_status_combo;
        const valid = info.row.original.valid;
        return (
          <EntryHover
            fullText={status}
            truncatedText={status}
            id={String(info.row.original.id + "-status")}
            innerCode={
              !valid && <div className="mt-1 w-full bg-red-200 text-sm text-red-500">{"PENDING over 6 months"}</div>
            }
          />
        );
      },
    },
    {
      accessorKey: "subject_referred_status_comment",
      header: "Status Comment",
      size: 300,
    },
    {
      accessorKey: "protocol_key",
      header: "Protocol Participant ID",
      size: 50,
      meta: {
        inputType: "text",
        headerStyles: "py-1",
      },
    },
  ];
}

export const MedicalRecordsColumns: ColumnDef<MedRecordData, ValueOf<MedRecordData>>[] = [
  {
    accessorKey: "clinicianName",
    accessorFn: getClinicianName,
    header: "Name",
  },
  {
    accessorKey: "organization",
    header: "Organization",
  },
  {
    accessorKey: "department",
    header: "Department",
  },
  {
    accessorKey: "tel_primary",
    header: "Telephone",
    accessorFn: (row) => formatPhoneNumber(row.tel_primary),
  },
  {
    accessorKey: "fax_primary",
    header: "Fax",
  },
  {
    accessorKey: "request_date",
    header: "Request Date",
    cell: InputCell,
    meta: {
      inputType: "date",
    },
  },
  {
    accessorKey: "response_date",
    header: "Response Date",
    cell: InputCell,
    meta: {
      inputType: "date",
    },
  },
  {
    accessorKey: "request_note",
    header: "Request Note",
    cell: InputCell,
    meta: {
      inputType: "text",
    },
  },
];

export function LabMriColumns({
  protocol_list,
  combo_scanner_availability,
  combo_scanner_type,
  combo_scanner_location,
  combo_yes_no,
}: {
  protocol_list: Map<number, string>;
} & ComboEnumMap): ColumnDef<LabMriData>[] {
  return [
    {
      accessorKey: "protocol_id",
      header: "Protocol",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: protocol_list,
        byID: true,
      },
    },
    {
      accessorKey: "scheduled_date",
      header: "Date Scheduled",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "scanned_date",
      header: "Date Scanned",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "combo_scanner_type",
      header: "Scan Type",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_scanner_type,
      },
    },
    {
      accessorKey: "combo_scanner_location",
      header: "Scanner Location",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_scanner_location,
      },
    },
    {
      accessorKey: "scan_available",
      header: "Scan Available",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_scanner_availability,
      },
    },
    {
      accessorKey: "vmri_analyzed",
      header: "VMRI Analyzed",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_yes_no,
      },
      /*meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }*/
    },
    {
      accessorKey: "notes",
      header: "Notes",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}

export function LabLpColumns({
  protocol_list,
  combo_yes_no,
  clinician_list,
}: {
  protocol_list: Map<number, string>;
  clinician_list: { [key: number]: string };
} & ComboEnumMap): ColumnDef<LabLpData>[] {
  return [
    {
      accessorKey: "protocol_id",
      header: "Protocol",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: protocol_list,
        byID: true,
      },
    },
    {
      accessorKey: "scheduled_date",
      header: "Date Scheduled",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "extracted_date",
      header: "Date Extracted",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "adrc_visit",
      header: "ADRC Visit",
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "ccs_extracted",
      header: "CC Extracted (99 = Unknown)",
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-20",
      },
    },
    {
      accessorKey: "csf_sid",
      header: "CSF ID",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-20",
      },
    },
    {
      accessorKey: "analyzed",
      header: "Analyzed",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_yes_no,
      },
      /*meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }*/
    },
    {
      accessorKey: "ncrad_collected_date",
      header: "NCRAD Collected",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "ncrad_sent_date",
      header: "NCRAD Sent",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
      /*cell: info => {
        return <input className="w-20" title='BioStac Sent' type='text' defaultValue={info.getValue() as string} />
      }*/
    },
    {
      accessorKey: "local_lab_send_date",
      header: "Local Lab Sent",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "clinician",
      header: "Clinician",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: clinician_list,
      },
    },
    {
      accessorKey: "notes",
      header: "Notes",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}

export function LabPetColumns({
  protocol_list,
  combo_pet_image_type,
  combo_scanner_availability,
  combo_yes_no,
}: {
  protocol_list: Map<number, string>;
} & ComboEnumMap): ColumnDef<LabPetData>[] {
  return [
    {
      accessorKey: "protocol_id",
      header: "Protocol",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: protocol_list,
        byID: true,
      },
    },
    {
      accessorKey: "scheduled_date",
      header: "Date Scheduled",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "scanned_date",
      header: "Date Scanned",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "combo_pet_image_type",
      header: "Scan Type",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_pet_image_type,
      },
    },
    {
      accessorKey: "combo_scan_available",
      header: "Scan Available",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_scanner_availability,
      },
    },
    {
      accessorKey: "combo_scan_analyzed",
      header: "Analyzed",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_yes_no,
      },
    },
    {
      accessorKey: "notes",
      header: "Notes",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}

export function LabPulseColumns({
  protocol_list,
}: {
  protocol_list: Map<number, string>;
} & ComboEnumMap): ColumnDef<LabPwvData>[] {
  return [
    {
      accessorKey: "protocol_id",
      header: "Protocol",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: protocol_list,
        byID: true,
      },
    },
    {
      accessorKey: "test_date",
      header: "Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "adrc_visit",
      header: "ADRC Visit",
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "notes",
      header: "Notes",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}

export function VisitsColumns({
  clinicianSearchList,
  combo_yes_no_na,
  combo_yes_no_maybe,
  combo_feedback_letter_sent,
  combo_accepted_rejected,
  combo_coordinator_location,
  combo_md_location,
  combo_psych_location,
}: {
  clinicianSearchList: Map<number, string>;
  combo_yes_no_na: string[];
  combo_yes_no_maybe: string[];
  combo_feedback_letter_sent: string[];
  combo_accepted_rejected: string[];
  combo_coordinator_location: string[];
  combo_md_location: string[];
  combo_psych_location: string[];
} & ComboEnumMap): ColumnDef<VisitsData>[] {
  return [
    {
      accessorKey: "yr_in_study",
      header: "ADRC Year",
      accessorFn: (row) => (row.yr_in_study === 0 ? "-" : row.yr_in_study),
    },
    {
      accessorKey: "uds_yr",
      header: "UDS Year",
      accessorFn: (row) => (row.uds_yr === 0 ? "-" : row.uds_yr),
    },
    {
      accessorKey: "exam_date",
      header: "Coordinator Exam Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "visit_coordinator",
      header: "Coordinator",
      accessorFn: (row) => {
        return clinicianSearchList.get(row.visit_coordinator);
      },
    },
    {
      accessorKey: "coordinator_location",
      header: "Coordinator Visit Location",
    },
    {
      accessorKey: "neuro_date",
      header: "Neuro Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "visit_md",
      header: "MD Name",
      accessorFn: (row) => {
        return clinicianSearchList.get(row.visit_md);
      },
    },
    {
      accessorKey: "md_location",
      header: "Neurology Visit Location",
    },
    {
      accessorKey: "psych_date",
      header: "Psychometry Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "visit_psychometrist",
      header: "Psychometrist",
      accessorFn: (row) => {
        return clinicianSearchList.get(row.visit_psychometrist);
      },
    },
    {
      accessorKey: "psychometrist_location",
      header: "Psychometry Visit Location",
    },
    {
      accessorKey: "biometrics_date",
      header: "Biometrics Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "visit_biometrist",
      header: "Biometrist",
      accessorFn: (row) => {
        return clinicianSearchList.get(row.visit_biometrist);
      },
    },
    {
      accessorKey: "ncrad_date_collected",
      header: "NCRAD Collected",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "ncrad_date_sent",
      header: "NCRAD Sent",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "local_lab_date_sent",
      header: "Local Lab Sent",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "notes",
      header: "Note",
    },
    {
      accessorKey: "diagnosis_call_date",
      header: "Diagnosis Call Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "diagnosis_call_clinician",
      header: "Diagnosis Call Clinician",
    },
    {
      accessorKey: "diagnosis_call_note",
      header: "Diagnosis Call Note",
    },
    {
      accessorKey: "diagnosis_letter_send_date",
      header: "Diagnosis Letter Send Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "feedback_letter_send_date",
      header: "Feedback Letter Send Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "apt_letter_send_date",
      header: "Appointment Letter Send Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "Label",
      header: "Label",
      accessorFn: (row) => formatDate(row.apt_letter_send_date),
      cell: LabelsPDFButton,
    },
    {
      accessorKey: "visit_transportation_provided",
      header: "Transportation Provided",
      cell: ({ row }) => (
        <input
          title="visit_transportation_provided"
          type="checkbox"
          checked={row.original.visit_transportation_provided}
          disabled
        />
      ),
    },
    {
      accessorKey: "compensation_made",
      header: "Compensation Made",
    },
    {
      accessorKey: "compensation_note",
      header: "Compendation Note",
    },
  ];
}

export const sourceProtocolMap: Record<number, string> = {
  0: " ",
  1: "Memory screening",
  2: "Outside medical records",
  3: "Self-report/interviewer impression",
  4: "Affiliated study",
  5: "Annual registry refresh",
};

export function CognitiveColumns({}: {}): ColumnDef<CognitiveData>[] {
  return [
    {
      accessorKey: "yr_in_study",
      header: "ADRC Visit #",
      accessorFn: (row) => (!row.yr_in_study ? "-" : row.yr_in_study),
    },
    {
      accessorKey: "visit_date",
      header: "Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "contact_memory_prob",
      header: "Subjective Complaint",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "neuro_dx",
      header: "Clinical Impression",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "dx",
      header: "ADRC Diagnosis",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "mmse",
      header: (props) => (
        <span className="mmse-anchor-element">
          {"MMSE"}
          <Tooltip anchorSelect=".mmse-anchor-element">
            <div>Mini Mental Status Exam</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "moca",
      header: (props) => (
        <span className="moca-anchor-element">
          {"MoCA"}
          <Tooltip anchorSelect=".moca-anchor-element">
            <div>Montreal Cognitive Assessment</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "moca_mis",
      header: (props) => (
        <span className="moca-mis-anchor-element">
          {"MoCA MIS"}
          <Tooltip anchorSelect=".moca-mis-anchor-element">
            <div>MoCA MIS</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "t_moca",
      header: (props) => (
        <span className="t-moca-anchor-element">
          {"T-MoCA"}
          <Tooltip anchorSelect=".t-moca-anchor-element">
            <div>T-MoCA</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "drs",
      header: (props) => (
        <span className="drs-anchor-element">
          {"DRS"}
          <Tooltip anchorSelect=".drs-anchor-element">
            <div>Dementia Rating Scale</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "cdr_glob",
      header: (props) => (
        <span className="cdr-anchor-element">
          {"CDR"}
          <Tooltip anchorSelect=".cdr-anchor-element">
            <div>Clinical Dementia Rating</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "source_protocol",
      header: "Source Protocol",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "cog_comment",
      header: "Comment",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}

export function CommunicationsLogColumns({
  protocolTitleSearchList,
}: {
  protocolTitleSearchList: Map<number, string>;
}): ColumnDef<CommunicationsLogData>[] {
  return [
    /* The old Communications Log Columns were replaced with the below new fields */
    {
      accessorKey: "protocol_id",
      header: "Protocol",
      cell: InputCell,
      accessorFn: ({ protocol_id }) => protocolTitleSearchList.get(protocol_id),
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "contact_date_and_time",
      header: "Contact Date/Time",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-60",
        headerStyles: "whitespace-nowrap py-1 px-20",
      },
      accessorFn: (row) => {
        if (row.contact_date_and_time) {
          const datetimeObj = new Date(row.contact_date_and_time + ".000Z");
          // calculate offset hours from UTC
          const offset = datetimeObj.getTimezoneOffset();
          const offsetHr = -offset / 60;

          // format datestring from UTC timezone in ISO (yyyy-mm-ddThh:mm:ss)
          // to user timezone in "en-US" locale (mm/dd/yyyy hh:mm:ss) to mimic date inputType format
          const datetime = `${datetimeObj.toLocaleString("en-US").replace(",", "")} UTC${offsetHr >= 0 ? "+" : ""}${offsetHr}`;

          return datetime;
        }

        return "";
      },
    },
    {
      accessorKey: "documented_by",
      header: "Documented By",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "contacted_by",
      header: "Contacted By",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "method_of_contact",
      header: "Method of Contact",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "contact_type",
      header: "Type of Contact",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "spoke_to",
      header: "Spoke to",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "regarding",
      header: "Regarding",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "outcome",
      header: "Outcome",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "comments",
      header: "Comments",
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-28",
      },
    },
    {
      accessorKey: "protocol_status",
      header: "Protocol Status",
      cell: (info) => {
        const status = info.row.original.protocol_status;
        return <EntryHover fullText={status} truncatedText={status} id={String(info.row.original.id + "-status")} />;
      },
      meta: {
        inputType: "text",
        inputStyles: "w-60",
        headerStyles: "whitespace-nowrap py-1 px-16",
      },
    },
  ];
}
