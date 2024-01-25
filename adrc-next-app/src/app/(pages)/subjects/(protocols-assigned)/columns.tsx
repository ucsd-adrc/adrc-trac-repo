import { LinkCell, DateCell } from '@/app/constants';
import { ColumnDef } from '@tanstack/react-table';

export const STATUSES = [
  "Completed",
  "Pending",
  "Referred",
  "Declined",
  "Excluded"
] as const;

export type protocolStatus = typeof STATUSES[number];

export interface ProtocolAssignedData {
  protocol_id: number
  protocol_title: string
  link: string
  recruitment_referral_source_id: number
  subject_referred_status_date: string,
  subject_referred_status: string,
  subject_referred_status_reason: string,
  subject_referred_status_comment: string,
  protocol_key: string
  del: string
}

export const columns: ColumnDef<ProtocolAssignedData>[] = [
  {
    accessorKey: 'protocol_title',
    header: 'Protocol',
    cell: info => {
      return <input title='Protocol' type='text' defaultValue={info.getValue() as string
      } />
    }
  },
  {
    accessorKey: 'link',
    header: 'Link to Protocol',
    cell: LinkCell<ProtocolAssignedData>
  },
  {
    accessorKey: 'recruitment_referral_source',
    header: 'Referral Source',
    cell: info => {
      return <input title='Referral Source' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'subject_referred_status_date',
    header: 'Status Date',
    cell: DateCell<ProtocolAssignedData>
  },
  {
    accessorKey: 'subject_referred_status',
    header: 'Status',
    cell: info => {
      return <input title='Status' type='text' defaultValue={info.getValue() as protocolStatus} />
    }
  },
  {
    accessorKey: 'subject_referred_status_reason',
    header: 'Status Reason',
    cell: info => {
      return <input title='Status Reason' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'subject_referred_status_comment',
    header: 'Status Comment',
    cell: info => {
      return <input title='Status Comment' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'protocol_key',
    header: 'Protocol Subject ID',
  },
  // {
  //   accessorKey: 'del',
  //   header: '️',
  //   cell: info => {
  //     return <button type='button' className='hover:bg-red-200'>{info.getValue() as string}</button>
  //   }
  // }
]