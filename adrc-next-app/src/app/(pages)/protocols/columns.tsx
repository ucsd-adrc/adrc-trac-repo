import { DateCell, ENUM_REFERRAL_SRC, ENUM_REFERRED_STATUS, LinkCell } from "@/app/constants";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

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

const columnHelper = createColumnHelper<ProtocolSubjectData>();

export const columns = [
  columnHelper.accessor("initial_contact_date", {
    header: "Initial Contact",
    cell: DateCell<ProtocolSubjectData>,
  }),
  columnHelper.accessor("subject_id", {
    header: "Subject ID #",
  }),
  columnHelper.accessor('regtry_id', {
    header: 'ADRC ID #',
  }),
  columnHelper.accessor('protocol_key', {
    header: 'Protocol Subject ID',
  }),
  columnHelper.accessor('demographic_hispanic', {
    header: 'Hispanic',
  }),
  columnHelper.accessor('demographic_primary_language', {
    header: 'Language',
  }),
  columnHelper.accessor('first_name', {
    header: 'First Name',
  }),
  columnHelper.accessor('last_name', {
    header: 'Last Name',
  }),
  columnHelper.accessor('link', {
    header: 'Link to Subject',
    cell: LinkCell<ProtocolSubjectData>,
  }),
  columnHelper.accessor('last_dx', {
    header: 'Clinical Impression',
  }),
  columnHelper.accessor('subject_referred_status_combo', {
    header: 'Status',
    cell: (info) => (<Dropdown 
        labelName={'subject_referred_status_combo'} 
        labelPrompt={''} 
        defaultValue={info.getValue()}
        inputStyles='w-32 overflow-ellipsis'
        datalist={ENUM_REFERRED_STATUS}
      />
    )
  }),
  columnHelper.accessor('subject_referred_status_date', {
    header: 'Status Date',
    cell: DateCell<ProtocolSubjectData>,
  }),
  columnHelper.accessor('subject_referred_status_reason', {
    header: 'Status Reason',
  }),
  columnHelper.accessor('subject_referred_status_comment', {
    header: 'Status Comment',
  }),
  columnHelper.accessor('referral_source_combo', {
    header: 'Referral Source',
    cell: (info) => (<Dropdown 
        labelName='referral_source_combo' 
        defaultValue={info.getValue()} 
        labelPrompt=''
        inputStyles='w-32 overflow-ellipsis'
        datalist={ENUM_REFERRAL_SRC}
      />
    )
  }),
  columnHelper.accessor('recruitment_referring_physician_name', {
    header: 'Referring Physician',
  }),
]