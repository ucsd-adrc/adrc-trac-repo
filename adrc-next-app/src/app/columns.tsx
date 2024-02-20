import { InputCell } from "./constants";
import { ColumnDef } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { MAIN_PAGES, LinkCell, ENUM_REFERRED_STATUS, DateCell, ENUM_REFERRAL_SRC, EditCell } from "./constants";
import { SubjReferredData } from "@/lib/types";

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
  combo_referral_src, combo_subject_referred_status
}: {
  combo_referral_src: string[];
  combo_subject_referred_status: string[];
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
  ];
}
