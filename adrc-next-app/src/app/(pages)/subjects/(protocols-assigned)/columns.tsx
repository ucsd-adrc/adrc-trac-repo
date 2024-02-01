import { LinkCell, DateCell, ENUM_REFERRED_STATUS, ENUM_REFERRAL_SRC } from '@/app/constants';
import Dropdown from '@/components/ui/dropdown';
import { ColumnDef } from '@tanstack/react-table';

export interface ProtocolAssignedData {
  protocol_id: number
  protocol_title: string
  link: string
  referral_source_combo: string
  subject_referred_status_date: string
  subject_referred_status_combo: string
  subject_referred_status_reason: string
  subject_referred_status_comment: string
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
    accessorKey: 'subject_referred_status_date',
    header: 'Status Date',
    cell: DateCell<ProtocolAssignedData>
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
    cell: info => {
      return <div>{info.getValue() as string}</div>
    }
  },
  // {
  //   accessorKey: 'del',
  //   header: '️',
  //   cell: info => {
  //     return <button type='button' className='hover:bg-red-200'>{info.getValue() as string}</button>
  //   }
  // }
]