import { CellContext, ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';

export const STATUSES = [
  "Completed",
  "Pending",
  "Referred",
  "Declined",
  "Excluded"
] as const;

export type protocolStatus = typeof STATUSES[number];

export interface ProtocolData {
  protocolID: number
  protocol: string
  link: string
  referralSrc: string
  statusDate: Date
  status: protocolStatus
  statusReason: string
  statusComment: string
  protocolSubjID: number
  del: string
}

export const DateCell = <T extends unknown>(info: CellContext<T, unknown>) => {
  const getDateString = (date?: Date) => {
    const newDate = date ? new Date(date) : new Date();
    return new Date(newDate.getTime() - newDate.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };

  return (<input
    title={info.column.columnDef.header as string}
    type='date'
    defaultValue={getDateString(info.getValue() as Date)}
  />);
}

export const LinkCell = <T extends unknown>(info: CellContext<T, unknown>) => {
  const link = info.getValue() as string
  return <Link href={link ? link : "#"} className="flex btn border-gray-300 justify-center pb-2">
    👓
  </Link>
}

export const columns: ColumnDef<ProtocolData>[] = [
  {
    accessorKey: 'protocol',
    header: 'Protocol',
    cell: info => {
      return <input title='Protocol' type='text' defaultValue={info.getValue() as string
      } />
    }
  },
  {
    accessorKey: 'link',
    header: 'Link',
    cell: LinkCell<ProtocolData>
  },
  {
    accessorKey: 'referralSrc',
    header: 'Referral Source',
    cell: info => {
      return <input title='Referral Source' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'statusDate',
    header: 'Status Date',
    cell: DateCell<ProtocolData>
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: info => {
      return <input title='Status' type='text' defaultValue={info.getValue() as protocolStatus} />
    }
  },
  {
    accessorKey: 'statusReason',
    header: 'Status Reason',
    cell: info => {
      return <input title='Status Reason' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'statusComment',
    header: 'Status Comment',
    cell: info => {
      return <input title='Status Comment' type='text' defaultValue={info.getValue() as string} />
    }
  },
  {
    accessorKey: 'protocolSubjID',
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