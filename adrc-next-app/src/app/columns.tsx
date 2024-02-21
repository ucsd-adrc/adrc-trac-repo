import { COMBOS } from "./constants";
import { DateCell, EditCell, InputCell, LinkCell } from "@/components/ui/Cells";
import { ColumnDef } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { MAIN_PAGES, ENUM_REFERRED_STATUS, ENUM_REFERRAL_SRC } from "./constants";
import { LabLpData, LabMriData, LabPetData, LabPwvData, MedRecordData, SubjReferredData } from "@/lib/types";
import { getClinicianName } from "@/lib/functions";
import Dropdown from "@/components/ui/dropdown";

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
      inputStyles: 'w-32 overflow-ellipsis',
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
      inputStyles: 'w-32 overflow-ellipsis',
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

export function columns_mri({
  protocol_list, combo_scanner_availability, combo_scanner_type, combo_scanner_location,
}: {
  protocol_list: { [key: number]: string; };
  combo_scanner_availability: string[];
  combo_scanner_type: string[];
  combo_scanner_location: string[];
}): ColumnDef<LabMriData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'protocol_id'}
          labelPrompt={''}
          datalist={protocol_list}
          byID
          defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'mri_scan_available',
      header: 'Scanned',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'mri_scan_available'}
          labelPrompt={''}
          datalist={combo_scanner_availability}
          defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'mri_date_scanned',
      header: 'Scan Date',
      cell: (DateCell<LabMriData>)
    },
    {
      accessorKey: 'mri_scanner_type',
      header: 'Scan Type',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'mri_scanner_type'}
          labelPrompt={''}
          datalist={combo_scanner_type}
          defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'mri_scanner_location',
      header: 'Scanner Location',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'mri_scanner_location'}
          labelPrompt={''}
          datalist={combo_scanner_location}
          defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'vmri_analyzed',
      header: 'VMRI Analyzed',
      cell: info => {
        return <input className="w-20" title='VMRI Analyzed' type='text' defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'mri_notes',
      header: 'Notes',
      cell: info => {
        return <input title='Notes' type='text' defaultValue={info.getValue() as string} />;
      }
    },
  ];
}

export function columns_lp({
  protocol_list,
}: {
  protocol_list: { [key: number]: string; };
}): ColumnDef<LabLpData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'protocol_id'}
          labelPrompt={''}
          datalist={protocol_list}
          byID
          defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'lp_date_scheduled',
      header: 'Date Scheduled',
      cell: (DateCell<LabLpData>)
    },
    {
      accessorKey: 'lp_date_extracted',
      header: 'Date Extracted',
      cell: (DateCell<LabLpData>)
    },
    {
      accessorKey: 'lp_adrc_vis',
      header: 'ADRC Visit',
      cell: info => {
        return <input className="w-10" title='ADRC Visit' type='number' defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'lp_cc_extracted',
      header: 'CC Extracted',
      cell: info => {
        return <input className="w-20" title='CC Extracted' type='text' defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'lp_csfid',
      header: 'CSF ID',
      cell: info => {
        return <input className="w-20" title='CSF ID' type='text' defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'lp_analyzed',
      header: 'Analyzed',
      cell: info => {
        return <input className="w-20" title='Analyzed' type='text' defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'lp_date_ncrad_collected',
      header: 'BioStac Collected',
      cell: (DateCell<LabLpData>)
    },
    {
      accessorKey: 'lp_date_ncrad_sent',
      header: 'BioStac Sent',
      cell: (DateCell<LabLpData>)
      /*cell: info => {
        return <input className="w-20" title='BioStac Sent' type='text' defaultValue={info.getValue() as string} />
      }*/
    },
    {
      accessorKey: 'lp_notes',
      header: 'Notes',
      cell: info => {
        return <input title='Notes' type='text' defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'lp_clinician',
      header: 'Clinician',
      cell: info => {
        return <input title='Clinician' type='text' defaultValue={info.getValue() as string} />;
      }
    },
  ];
}

export function columns_pet({
  protocol_list, combo_pet_image_type, combo_scanner_availability,
}: {
  protocol_list: { [key: number]: string} 
  combo_scanner_availability: string[]
  combo_pet_image_type: string[]
}): ColumnDef<LabPetData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'protocol_id'}
          labelPrompt={''}
          datalist={protocol_list}
          byID
          defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'pet_date_scanned',
      header: 'Scan Date',
      cell: (DateCell<LabPetData>)
    },
    {
      accessorKey: 'pet_image_type',
      header: 'Scan Type',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'pet_image_type'}
          labelPrompt={''}
          datalist={combo_pet_image_type}
          defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'pet_scan_available',
      header: 'Scanned',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'pet_scan_available'}
          labelPrompt={''}
          datalist={combo_scanner_availability}
          defaultValue={info.getValue() as string} />
      }
    },
  ]
}

export function columns_pulse({
  protocol_list, combo_subject_referred_status,
}: {
  protocol_list: { [key: number]: string; };
  combo_subject_referred_status: string[];
}): ColumnDef<LabPwvData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'protocol_id'}
          labelPrompt={''}
          datalist={protocol_list}
          byID
          defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'pwv_date',
      header: 'Date',
      cell: (DateCell<LabPwvData>)
    },
    {
      accessorKey: 'pwv_adrcvis',
      header: 'ADRC Visit',
      cell: info => {
        return <input className="w-10" title='ADRC Visit' type='number' defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'pwv_status',
      header: 'Status',
      cell: info => {
        return <Dropdown
          className="text-sm"
          labelName={'pwv_status'}
          labelPrompt={''}
          datalist={combo_subject_referred_status}
          defaultValue={info.getValue() as string} />;
      }
    },
    {
      accessorKey: 'pwv_notes',
      header: 'Notes',
      cell: info => {
        return <input title='Notes' type='text' defaultValue={info.getValue() as string} />;
      }
    },
  ];
}
