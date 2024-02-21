import { COMBOS } from "./constants";
import { DateCell, EditCell, InputCell, LinkCell } from "@/components/ui/Cells";
import { ColumnDef } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { MAIN_PAGES, ENUM_REFERRED_STATUS, ENUM_REFERRAL_SRC } from "./constants";
import { LabLpData, LabMriData, LabPetData, LabPwvData, MedRecordData, SubjReferredData } from "@/lib/types";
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
    cell: InputCell,
    meta: {
      inputType: 'text'
    },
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
    }
  },
  {
    accessorKey: 'subject_referred_status_date',
    header: 'Status Date',
    cell: DateCell
  },
  {
    accessorKey: 'subject_referred_status_reason',
    header: 'Status Reason',
  },
  {
    accessorKey: 'subject_referred_status_comment',
    header: 'Status Comment',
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
    accessorKey: 'recruitment_referring_physician_name',
    header: 'Referring Physician',
  },
  {
    id: 'edit',
    cell: EditCell
  }
]

export function ProtocolAssignedColumns({
  combo_referral_src, 
  combo_referred_status
}: Record<ValueOf<typeof COMBOS>, string[]>): ColumnDef<SubjReferredData>[] {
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
    {
      id: 'edit',
      cell: EditCell
    }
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
    cell: InputCell,
    meta: {
      inputType: 'tel',
    }
  },
  {
    accessorKey: 'fax_primary',
    header: 'Fax',
    cell: InputCell,
    meta: {
      inputType: 'tel'
    }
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
    header: 'Request Note'
  },
  {
    id: 'edit',
    cell: EditCell
  }
]

export function LabMriColumns({
  protocol_list, combo_scanner_availability, combo_scanner_type, combo_scanner_location,
}: {
  protocol_list: {[key: number]: string}
} & Record<ValueOf<typeof COMBOS>, string[]>): ColumnDef<LabMriData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: InputCell,
      meta: {
        inputType: 'select',
        inputStyles: dropdownStyle,
        options: protocol_list
      },
    },
    {
      accessorKey: 'mri_scan_available',
      header: 'Scanned',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_scanner_availability
      },
    },
    {
      accessorKey: 'mri_date_scanned',
      header: 'Scan Date',
      cell: InputCell,
      meta: {
        inputType: 'date',
      }
    },
    {
      accessorKey: 'mri_scanner_type',
      header: 'Scan Type',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_scanner_type
      },
    },
    {
      accessorKey: 'mri_scanner_location',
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
      accessorKey: 'mri_notes',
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
        options: protocol_list
      },
    },
    {
      accessorKey: 'lp_date_scheduled',
      header: 'Date Scheduled',
      cell: InputCell,
      meta: {
        inputType: 'date',
      }
    },
    {
      accessorKey: 'lp_date_extracted',
      header: 'Date Extracted',
      cell: InputCell,
      meta: {
        inputType: 'date',
      }
    },
    {
      accessorKey: 'lp_adrc_vis',
      header: 'ADRC Visit',
      cell: InputCell,
      meta: {
        inputType: 'number',
        inputStyles: 'w-10'
      }
    },
    {
      accessorKey: 'lp_cc_extracted',
      header: 'CC Extracted',
      cell: InputCell,
      meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }
    },
    {
      accessorKey: 'lp_csfid',
      header: 'CSF ID',
      cell: InputCell,
      meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }
    },
    {
      accessorKey: 'lp_analyzed',
      header: 'Analyzed',
      cell: InputCell,
      meta: {
        inputType: 'text',
        inputStyles: 'w-20'
      }
    },
    {
      accessorKey: 'lp_date_ncrad_collected',
      header: 'BioStac Collected',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
    },
    {
      accessorKey: 'lp_date_ncrad_sent',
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
      accessorKey: 'lp_notes',
      header: 'Notes',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
    {
      accessorKey: 'lp_clinician',
      header: 'Clinician',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
  ];
}

export function LabPetColumns({
  protocol_list, combo_pet_image_type, combo_scanner_availability,
}: {
  protocol_list: {[key: number]: string}
} & Record<ValueOf<typeof COMBOS>, string[]>): ColumnDef<LabPetData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: InputCell,
      meta: {
        inputType: 'select',
        inputStyles: dropdownStyle,
        options: protocol_list
      }
    },
    {
      accessorKey: 'pet_date_scanned',
      header: 'Scan Date',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
    },
    {
      accessorKey: 'pet_image_type',
      header: 'Scan Type',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_pet_image_type
      }
    },
    {
      accessorKey: 'pet_scan_available',
      header: 'Scanned',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_scanner_availability
      }
    },
  ]
}

export function LabPulseColumns({
  protocol_list, combo_referred_status,
}: {
  protocol_list: {[key: number]: string}
} & Record<ValueOf<typeof COMBOS>, string[]>): ColumnDef<LabPwvData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: InputCell,
      meta: {
        inputType: 'select',
        inputStyles: dropdownStyle,
        options: protocol_list
      }
    },
    {
      accessorKey: 'pwv_date',
      header: 'Date',
      cell: InputCell,
      meta: {
        inputType: 'date'
      }
    },
    {
      accessorKey: 'pwv_adrcvis',
      header: 'ADRC Visit',
      cell: InputCell,
      meta: {
        inputType: 'number',
        inputStyles: 'w-10'
      }
    },
    {
      accessorKey: 'pwv_status',
      header: 'Status',
      cell: InputCell,
      meta: {
        inputType: 'select',
        options: combo_referred_status
      }
    },
    {
      accessorKey: 'pwv_notes',
      header: 'Notes',
      cell: InputCell,
      meta: {
        inputType: 'text'
      }
    },
  ];
}
