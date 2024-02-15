import { DateCell, ENUM_REFERRAL_SRC, ENUM_REFERRED_STATUS, EditCell, LinkCell, MAIN_PAGES } from "@/app/constants";
import Dropdown from "@/components/ui/dropdown";
import { useEditableInputCell } from "@/lib/hooks";
import { SubjReferredData } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";

export interface ProtocolSubjectData {
  id: number,
  initial_contact_date: string,
  subject_id: number,
  regtry_id: number,
  protocol_key: string,
  demographic_hispanic: string,
  demographic_primary_language: string,
  first_name: string,
  last_name: string,
  link: string,
  last_dx: string,
  contact_dx: string,
  subject_referred_status_combo: string,
  subject_referred_status_date: string,
  subject_referred_status_reason: string,
  subject_referred_status_comment: string,
  referral_source_combo: string,
  recruitment_referring_physician_name: string,
  del: string
}

export const columns: ColumnDef<SubjReferredData, ValueOf<SubjReferredData>>[] = [
  {
    accessorKey: 'initial_contact_date',
    header: 'Initial Contact',
    cell: useEditableInputCell,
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
    cell: useEditableInputCell,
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
    cell: useEditableInputCell,
    meta: {
      inputType: 'select',
      inputStyles: 'w-32 overflow-ellipsis',
      options: ENUM_REFERRED_STATUS
    }
    // cell: info => {
    //   return <Dropdown 
    //     labelName={'subject_referred_status_combo'} 
    //     labelPrompt={''} 
    //     defaultValue={info.getValue() as string}
    //     inputStyles='w-32 overflow-ellipsis'
    //     datalist={ENUM_REFERRED_STATUS}
    //   />
    // }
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
    cell: useEditableInputCell,
    meta: {
      inputType: 'select',
      inputStyles: 'w-32 overflow-ellipsis',
      options: ENUM_REFERRAL_SRC
    }
    // cell: info => {
    //   return <Dropdown 
    //     labelName='referral_source_combo' 
    //     defaultValue={info.getValue() as string} 
    //     labelPrompt=''
    //     inputStyles='w-32 overflow-ellipsis'
    //     datalist={ENUM_REFERRAL_SRC}
    //   />
    // }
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