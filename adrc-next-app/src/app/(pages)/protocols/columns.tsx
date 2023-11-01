import { DateCell, LinkCell } from "../subjects/(protocols-assigned)/columns";
import { ColumnDef } from "@tanstack/react-table";

export interface ProtocolSubjectData {
  initial_contact_date: string,
  subject_id: number,
  regtry_id: number,
  protocol_subject_id: number,
  demographic_hispanic: string,
  demographic_primary_language: string,
  first_name: string,
  last_name: string,
  link: string,
  last_dx: string,
  contact_dx: string,
  subject_referred_status_id: number,
  subject_referred_status_date: string,
  subject_referred_status_reason: string,
  subject_referred_status_comment: string,
  recruitment_referral_source_id: number,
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
    accessorKey: 'subject_id',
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
    header: 'Link',
    cell: LinkCell<ProtocolSubjectData>
  },
  {
    accessorKey: 'last_dx',
    header: 'Clinical Impression',
  },
  {
    accessorKey: 'subject_referred_status_id',
    header: 'Status',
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
    accessorKey: 'recruitment_referral_src_id',
    header: 'Referral Source',
  },
  {
    accessorKey: 'recruitment_referring_physician_name',
    header: 'Referring Physician',
  },
]