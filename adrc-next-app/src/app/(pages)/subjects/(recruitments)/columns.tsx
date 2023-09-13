import { ColumnDef } from "@tanstack/react-table"

export interface PhysicianData {
  physName: string,
  org: string,
  dept: string,
  phone: string,
  fax: string,
  sent: boolean,
  reqDate: string | null,
  respDate: string | null,
  note: string,
};

export const columns: ColumnDef<PhysicianData>[] = [
  {
    accessorKey: "physName",
    header: "Physician Name",
  },
  {
    accessorKey: "org",
    header: "Organization",
  },
  {
    accessorKey: "dept",
    header: "Department",
  },
  {
    accessorKey: "phone",
    header: "Telephone",
  },
  {
    accessorKey: "fax",
    header: "Fax",
  },
  {
    accessorKey: "sent",
    header: "Sent",
  },
  {
    accessorKey: "reqDate",
    header: "Request Date",
    cell: info => {
      return <input disabled title='Status Date' type='date' defaultValue={(info.getValue() ?? '') as string} />
    }
  },
  {
    accessorKey: "respDate",
    header: "Response Date",
    cell: info => {
      return <input disabled title='Status Date' type='date' defaultValue={(info.getValue() ?? '') as string} />
    }
  },
  {
    accessorKey: "note",
    header: "Note",
  },
]