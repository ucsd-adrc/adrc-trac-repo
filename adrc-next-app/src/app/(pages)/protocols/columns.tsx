import { Language } from "@/app/constants";
import { DateCell, LinkCell, protocolStatus } from "../subjects/(protocols-assigned)/columns";
import { ColumnDef } from "@tanstack/react-table";

export interface ProtocolSubjectData {
  initContact: Date,
  subjID: number,
  adrcID: number,
  protocolSubjID: number,
  hispanic: boolean,
  language: Language,
  firstName: string,
  lastName: string,
  link: string,
  clinImpression: string,
  status: protocolStatus,
  statusDate: Date,
  statusReason: string
  statusComment: string
  referralSrc: string
  referringPhys: string
  del: string
}

export const columns: ColumnDef<ProtocolSubjectData>[] = [
  {
    accessorKey: 'initContact',
    header: 'Initial Contact',
    cell: info => DateCell(info)
  },
  {
    accessorKey: 'subjID',
    header: 'Subject ID #',
  },
  {
    accessorKey: 'adrcID',
    header: 'ADRC ID #',
  },
  {
    accessorKey: 'protocolSubjID',
    header: 'Protocol Subject ID',
  },
  {
    accessorKey: 'hispanic',
    header: 'Hispanic',
  },
  {
    accessorKey: 'language',
    header: 'Language',
  },
  {
    accessorKey: 'firstName',
    header: 'First Name',
  },
  {
    accessorKey: 'lastName',
    header: 'Last Name',
  },
  {
    accessorKey: 'link',
    header: 'Link',
    cell: LinkCell<ProtocolSubjectData>
  },
  {
    accessorKey: 'clinImpression',
    header: 'Clinical Impression',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
  {
    accessorKey: 'statusDate',
    header: 'Status Date',
    cell: DateCell<ProtocolSubjectData>
  },
  {
    accessorKey: 'statusReason',
    header: 'Status Reason',
  },
  {
    accessorKey: 'statusComment',
    header: 'Status Comment',
  },
  {
    accessorKey: 'referralSrc',
    header: 'Referral Source',
  },
  {
    accessorKey: 'referringPhys',
    header: 'Referring Physician',
  },
]