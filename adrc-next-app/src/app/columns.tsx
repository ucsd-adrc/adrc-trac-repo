import { InputCell, LinkCell } from "@/components/ui/Cells";
import { ColumnDef } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { MAIN_PAGES, ENUM_REFERRED_STATUS, ENUM_REFERRAL_SRC } from "./constants";
import { ComboEnumMap, LabLpData, LabMriData, LabPetData, LabPwvData, MedRecordData, SubjReferredData } from "@/lib/types";
import { getClinicianName } from "@/lib/functions";

const dropdownStyle = 'w-32 overflow-ellipsis'

export const ProtocolSubjectColumns: ColumnDef<SubjReferredData, ValueOf<SubjReferredData>>[] = [
  {
    accessorKey: 'initial_contact_date',
    header: 'Initial Contact',
    cell: InputCell,
    meta: {
      inputType: 'date'
    }
  },
  {
    accessorKey: 'subject_id',
    header: 'Subject ID #',
  },
  {
    accessorKey: 'regtry_id',
    header: 'ADRC ID #',
  },
  {
    accessorKey: 'protocol_key',
    header: 'Protocol Subject ID',
  },
  {
    accessorKey: 'demographic_hispanic',
    header: 'Hispanic',
  },
  {
    accessorKey: 'demographic_primary_language',
    header: 'Language',
  },
  {
    accessorKey: 'first_name',
    header: 'First Name',
  },
  {
    accessorKey: 'last_name',
    header: 'Last Name',
  },
  {
    accessorKey: 'link',
    accessorFn: ({subject_id}) => `${MAIN_PAGES.Subjects}?id=${subject_id}`,
    header: 'Link to Subject',
    cell: LinkCell
  },
  {
    accessorKey: 'last_dx',
    header: 'Clinical Impression',
  },
  {
    accessorKey: 'subject_referred_status_combo',
    header: 'Status',
    cell: InputCell,
    meta: {
      inputType: 'select',
      inputStyles: dropdownStyle,
      options: ENUM_REFERRED_STATUS
    },
  },
  {
    accessorKey: 'subject_referred_status_date',
    header: 'Status Date',
    cell: InputCell,
    meta: {
      inputType: 'date'
    },
  },
  {
    accessorKey: 'subject_referred_status_reason',
    header: 'Status Reason',
    cell: InputCell,
    meta: {
      inputType: 'text'
    }
  },
  {
    accessorKey: 'subject_referred_status_comment',
    header: 'Status Comment',
    cell: InputCell,
    meta: {
      inputType: 'text'
    }
  },
  {
    accessorKey: 'referral_source_combo',
    header: 'Referral Source',
    cell: InputCell,
    meta: {
      inputType: 'select',
      inputStyles: dropdownStyle,
      options: ENUM_REFERRAL_SRC
    }
  },
  {
    accessorKey: 'referring_physician_name',
    header: 'Referring Physician',
    cell: InputCell,
    meta: {
      inputType: 'text'
    }
  },
]

export function ProtocolAssignedColumns({
  combo_referral_src, 
  combo_referred_status
}: ComboEnumMap): ColumnDef<SubjReferredData>[] {
  return [
    {
      accessorKey: 'protocol_title',
      header: 'Protocol',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
    {
      accessorKey: 'link',
      accessorFn: ({ protocol_id }) => `${MAIN_PAGES.Protocols}?id=${protocol_id}`,
      header: 'Link to Protocol',
      cell: LinkCell
    },
    {
      accessorKey: 'referral_source_combo',
      header: 'Referral Source',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_referral_src
      }
    },
    {
      accessorKey: 'subject_referred_status_date',
      header: 'Status Date',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
    },
    {
      accessorKey: 'subject_referred_status_combo',
      header: 'Status',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_referred_status
      }
    },
    {
      accessorKey: 'subject_referred_status_reason',
      header: 'Status Reason',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
    {
      accessorKey: 'subject_referred_status_comment',
      header: 'Status Comment',
      cell: InputCell,
      meta: {
        inputType: 'text',
      }
    },
    {
      accessorKey: 'protocol_key',
      header: 'Protocol Subject ID',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
  ];
}

export const MedicalRecordsColumns: ColumnDef<MedRecordData, ValueOf<MedRecordData>>[] = [
  {
    accessorKey: 'physicianName',
    accessorFn: getClinicianName,
    header: 'Name'
  },
  {
    accessorKey: 'organization',
    header: 'Organization'
  },
  {
    accessorKey: 'department',
    header: 'Department'
  },
  {
    accessorKey: 'tel_primary',
    header: 'Telephone',
  },
  {
    accessorKey: 'fax_primary',
    header: 'Fax',
  },
  {
    accessorKey: 'request_date',
    header: 'Request Date',
    cell: InputCell,
    meta: {
      inputType: 'date'
    }
  },
  {
    accessorKey: 'response_date',
    header: 'Response Date',
    cell: InputCell,
    meta: {
      inputType: 'date'
    }

  },
  {
    accessorKey: 'request_note',
    header: 'Request Note',
    cell: InputCell,
    meta: {
      inputType: 'text'
    }
  },
]

export function LabMriColumns({
  protocol_list, combo_scanner_availability, combo_scanner_type, combo_scanner_location,
}: {
  protocol_list: {[key: number]: string}
} & ComboEnumMap): ColumnDef<LabMriData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: InputCell,
      meta: {
        inputType: 'select',
        inputStyles: dropdownStyle,
        options: protocol_list,
        byID: true
      },
    },
    {
      accessorKey: 'scan_available',
      header: 'Scanned',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_scanner_availability
      },
    },
    {
      accessorKey: 'scanned_date',
      header: 'Scan Date',
      cell: InputCell,
      meta: {
        inputType: 'date',
      }
    },
    {
      accessorKey: 'combo_scanner_type',
      header: 'Scan Type',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_scanner_type
      },
    },
    {
      accessorKey: 'combo_scanner_location',
      header: 'Scanner Location',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_scanner_location
      },
    },
    {
      accessorKey: 'vmri_analyzed',
      header: 'VMRI Analyzed',
      cell: InputCell,
      meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }
    },
    {
      accessorKey: 'notes',
      header: 'Notes',
      cell: InputCell,
      meta: {
        inputType: 'text',
      }
    },
  ];
}

export function LabLpColumns({
  protocol_list,
}: {
  protocol_list: { [key: number]: string; };
}): ColumnDef<LabLpData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: InputCell,
      meta: {
        inputType: 'select',
        inputStyles: dropdownStyle,
        options: protocol_list,
        byID: true,
      },
    },
    {
      accessorKey: 'scheduled_date',
      header: 'Date Scheduled',
      cell: InputCell,
      meta: {
        inputType: 'date',
      }
    },
    {
      accessorKey: 'extracted_date',
      header: 'Date Extracted',
      cell: InputCell,
      meta: {
        inputType: 'date',
      }
    },
    {
      accessorKey: 'adrc_visit',
      header: 'ADRC Visit',
      cell: InputCell,
      meta: {
        inputType: 'number',
        inputStyles: 'w-10'
      }
    },
    {
      accessorKey: 'ccs_extracted',
      header: 'CC Extracted',
      cell: InputCell,
      meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }
    },
    {
      accessorKey: 'csf_sid',
      header: 'CSF ID',
      cell: InputCell,
      meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }
    },
    {
      accessorKey: 'analyzed',
      header: 'Analyzed',
      cell: InputCell,
      meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }
    },
    {
      accessorKey: 'ncrad_collected_date',
      header: 'BioStac Collected',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
    },
    {
      accessorKey: 'ncrad_sent_date',
      header: 'BioStac Sent',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
      /*cell: info => {
        return <input className="w-20" title='BioStac Sent' type='text' defaultValue={info.getValue() as string} />
      }*/
    },
    {
      accessorKey: 'local_lab_send_date',
      header: 'Local Lab Sent',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
    },
    {
      accessorKey: 'clinician',
      header: 'Clinician',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
    {
      accessorKey: 'notes',
      header: 'Notes',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
  ];
}

export function LabPetColumns({
  protocol_list, combo_pet_image_type, combo_yes_no,
}: {
  protocol_list: {[key: number]: string}
} & ComboEnumMap): ColumnDef<LabPetData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: InputCell,
      meta: {
        inputType: 'select',
        inputStyles: dropdownStyle,
        options: protocol_list,
        byID: true,
      }
    },
    {
      accessorKey: 'scanned_date',
      header: 'Scan Date',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
    },
    {
      accessorKey: 'combo_pet_image_type',
      header: 'Scan Type',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_pet_image_type
      }
    },
    {
      accessorKey: 'combo_scan_available',
      header: 'Scanned',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_yes_no
      }
    },
    {
      accessorKey: 'combo_scan_analyzed',
      header: 'Analyzed',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_yes_no
      }
    },
    {
      accessorKey: 'notes',
      header: 'Notes',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
  ]
}

export function LabPulseColumns({
  protocol_list, combo_referred_status,
}: {
  protocol_list: {[key: number]: string}
} & ComboEnumMap): ColumnDef<LabPwvData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: InputCell,
      meta: {
        inputType: 'select',
        inputStyles: dropdownStyle,
        options: protocol_list,
        byID: true,
      }
    },
    {
      accessorKey: 'test_date',
      header: 'Date',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
    },
    {
      accessorKey: 'adrc_visit',
      header: 'ADRC Visit',
      cell: InputCell,
      meta: {
        inputType: 'number',
        inputStyles: 'w-10'
      }
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_referred_status
      }
    },
    {
      accessorKey: 'notes',
      header: 'Notes',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
  ];
}
