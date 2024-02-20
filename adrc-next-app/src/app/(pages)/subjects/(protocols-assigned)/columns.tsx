import { LinkCell, DateCell, MAIN_PAGES, EditCell } from '@/app/constants';
import Dropdown from '@/components/ui/dropdown';
import { InputCell } from "@/app/constants";
import { SubjReferredData } from '@/lib/types';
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

export function columns({
  combo_referral_src,
  combo_subject_referred_status
} : {
  combo_referral_src: string[]
  combo_subject_referred_status: string[]
}): ColumnDef<SubjReferredData>[] {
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
      accessorFn: ({protocol_id}) => `${MAIN_PAGES.Protocols}?id=${protocol_id}`,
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
        options: combo_subject_referred_status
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
  ]
}