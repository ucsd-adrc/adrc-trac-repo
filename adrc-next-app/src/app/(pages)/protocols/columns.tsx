import { DateCell, ENUM_REFERRAL_SRC, ENUM_REFERRED_STATUS, LinkCell } from "@/app/constants";
import Dropdown from "@/components/ui/dropdown";
import { ColumnDef } from "@tanstack/react-table";

export interface ProtocolSubjectData {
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

export const columns: ColumnDef<ProtocolSubjectData>[] = [
  {
    accessorKey: 'initial_contact_date',
    header: 'Initial Contact',
    cell: info => DateCell(info)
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
    header: 'Link to Subject',
    cell: LinkCell<ProtocolSubjectData>
  },
  {
    accessorKey: 'last_dx',
    header: 'Clinical Impression',
  },
  {
    accessorKey: 'subject_referred_status_combo',
    header: 'Status',
    cell: info => {
      return <Dropdown 
        labelName={'subject_referred_status_combo'} 
        labelPrompt={''} 
        defaultValue={info.getValue() as string}
        inputStyles='w-32 overflow-ellipsis'
        datalist={ENUM_REFERRED_STATUS}
      />
    }
  },
  {
    accessorKey: 'subject_referred_status_date',
    header: 'Status Date',
    cell: DateCell<ProtocolSubjectData>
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
    cell: info => {
      return <Dropdown 
        labelName='referral_source_combo' 
        defaultValue={info.getValue() as string} 
        labelPrompt=''
        inputStyles='w-32 overflow-ellipsis'
        datalist={ENUM_REFERRAL_SRC}
      />
    }
  },
  {
    accessorKey: 'recruitment_referring_physician_name',
    header: 'Referring Physician',
  },
]