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
  ContactsLogData,
} from "@/lib/types";
import { getClinicianName } from "@/lib/functions";
import { Tooltip } from "react-tooltip";

const dropdownStyle = "w-32 overflow-ellipsis";

export function ProtocolSubjectColumns({
  combo_referral_src,
  combo_referred_status,
}: ComboEnumMap): ColumnDef<SubjReferredData, ValueOf<SubjReferredData>>[] {
  return [
    {
      accessorKey: "initial_contact_date",
      header: "Initial Contact",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "subject_id",
      header: "Subject ID #",
    },
    {
      accessorKey: "adrcid",
      header: "ADRC ID #",
    },
    {
      accessorKey: "protocol_key",
      header: "Protocol Subject ID",
    },
    {
      accessorKey: "demographic_hispanic",
      header: "Hispanic",
    },
    {
      accessorKey: "demographic_primary_language",
      header: "Language",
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
      accessorKey: "link",
      accessorFn: ({ subject_id }) => `${MAIN_PAGES.Subjects}?id=${subject_id}`,
      header: "Link to Subject",
      cell: LinkCell,
    },
    {
      accessorKey: "last_dx",
      header: "Clinical Impression",
    },
    {
      accessorKey: "subject_referred_status_combo",
      header: "Status",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_referred_status,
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
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "subject_referred_status_comment",
      header: "Status Comment",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "referral_source_combo",
      header: "Referral Source",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_referral_src,
      },
    },
    {
      accessorKey: "referring_physician_name",
      header: "Referring Physician",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}

export function ProtocolAssignedColumns({
  protocolTitleSearchList,
  combo_referral_src,
  combo_referred_status,
}: {
  protocolTitleSearchList: { [key: number]: string };
} & ComboEnumMap): ColumnDef<ProtoAssignedData>[] {
  return [
    {
      accessorKey: "protocol_id",
      header: "Protocol",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: protocolTitleSearchList,
        byID: true,
      },
    },
    {
      accessorKey: "link",
      accessorFn: ({ protocol_id }) => `${MAIN_PAGES.Protocols}?id=${protocol_id}`,
      header: "Link to Protocol",
      cell: LinkCell,
    },
    {
      accessorKey: "referral_source_combo",
      header: "Referral Source",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_referral_src,
        inputStyles: dropdownStyle,
      },
    },
    {
      accessorKey: "consent_date",
      header: "Consent Date",
      cell: DateCell,
      meta: {
        inputType: "date",
        disabled: true,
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
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_referred_status,
        inputStyles: dropdownStyle,
      },
    },
    {
      accessorKey: "subject_referred_status_reason",
      header: "Status Reason",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "subject_referred_status_comment",
      header: "Status Comment",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "protocol_key",
      header: "Protocol Subject ID",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}

export const MedicalRecordsColumns: ColumnDef<MedRecordData, ValueOf<MedRecordData>>[] = [
  {
    accessorKey: "physicianName",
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
  protocol_list: { [key: number]: string };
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
      accessorKey: "scan_available",
      header: "Scan Available",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_scanner_availability,
      },
    },
    {
      accessorKey: "scanned_date",
      header: "Scan Date",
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
  protocol_list: { [key: number]: string };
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
        inputType: "text",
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
        byID: true,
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
  protocol_list: { [key: number]: string };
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
      accessorKey: "scanned_date",
      header: "Scan Date",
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
  protocol_list: { [key: number]: string };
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
  physicianSearchList,
  combo_yes_no_na,
  combo_yes_no_maybe,
  combo_feedback_letter_sent,
  combo_accepted_rejected,
  combo_coordinator_location,
  combo_md_location,
  combo_psych_location,
}: {
  physicianSearchList: { [key: number]: string };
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
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "uds_yr",
      header: "UDS Year",
      cell: InputCell,
      meta: {
        inputType: "number",
        inputStyles: "w-10",
      },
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
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: physicianSearchList,
        byID: true,
      },
    },
    {
      accessorKey: "coordinator_location",
      header: "Coordinator Visit Location",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_coordinator_location,
      },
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
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: physicianSearchList,
        byID: true,
      },
    },
    {
      accessorKey: "md_location",
      header: "Neurology Visit Location",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_md_location,
      },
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
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: physicianSearchList,
        byID: true,
      },
    },
    {
      accessorKey: "psychometrist_location",
      header: "Psychometry Visit Location",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_psych_location,
      },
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
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: physicianSearchList,
        byID: true,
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
      header: "MCRAD Sent",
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
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "diagnosis_call_made",
      header: "Diagnosis Call Made",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_yes_no_na,
      },
    },
    {
      accessorKey: "diagnosis_call_note",
      header: "Diagnosis Call Note",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "diagnosis_letter_sent",
      header: "Diagnosis Letter Sent",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_yes_no_na,
      },
    },
    {
      accessorKey: "feedback_letter_sent",
      header: "Feedback Letter Sent",
      cell: InputCell,
      meta: {
        inputType: "select",
        options: combo_feedback_letter_sent,
      },
    },
    {
      accessorKey: "apt_letter_sent",
      header: "Appointment Letter Sent",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_yes_no_maybe,
      },
    },
    {
      accessorKey: "visit_transportation_provided",
      header: "Transportation Provided",
      cell: InputCell,
      meta: {
        inputType: "checkbox",
      },
    },
    {
      accessorKey: "compensation_made",
      header: "Compensation Made",
      cell: InputCell,
      meta: {
        inputType: "select",
        inputStyles: dropdownStyle,
        options: combo_accepted_rejected,
      },
    },
    {
      accessorKey: "compensation_note",
      header: "Compendation Note",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}

export function CognitiveColumns({}: {}): ColumnDef<CognitiveData>[] {
  return [
    {
      accessorKey: "yr_in_study",
      header: "ADRC Visit #",
    },
    {
      accessorKey: "visit_date",
      header: "Date",
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "subjective_complaint",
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
        inputType: "text",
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
        inputType: "text",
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
        inputType: "text",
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
        inputType: "text",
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
        inputType: "text",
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
        inputType: "text",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "lm_immediate_recall",
      header: (props) => (
        <span className="lm-i-anchor-element">
          {"LM\u2011I"}
          <Tooltip anchorSelect=".lm-i-anchor-element">
            <div>Logical Memory - Immediate Recall</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "lm_delayed_recall",
      header: (props) => (
        <span className="lm-d-anchor-element">
          {"LM\u2011D"}
          <Tooltip anchorSelect=".lm-d-anchor-element">
            <div>Logical Memory - Delayed Recall</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "cs_immediate_recall",
      header: (props) => (
        <span className="cs-i-anchor-element">
          {"CS\u2011I"}
          <Tooltip anchorSelect=".cs-i-anchor-element">
            <div>Craft Story - Immediate Recall</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "text",
        inputStyles: "w-10",
      },
    },
    {
      accessorKey: "cs_delayed_recall",
      header: (props) => (
        <span className="cs-d-anchor-element">
          {"CS\u2011D"}
          <Tooltip anchorSelect=".cs-d-anchor-element">
            <div>Craft Story - Delayed Recall</div>
          </Tooltip>
        </span>
      ),
      cell: InputCell,
      meta: {
        inputType: "text",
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

export function ContactsLogColumns(): ColumnDef<ContactsLogData>[] {
  return [
    {
      accessorKey: "username",
      header: "Username",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "date",
      header: "Date",
      cell: InputCell,
      meta: {
        inputType: "date",
      },
    },
    {
      accessorKey: "reason",
      header: "Reason",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
    {
      accessorKey: "result",
      header: "Result",
      cell: InputCell,
      meta: {
        inputType: "text",
      },
    },
  ];
}
