import { PhoneNumberDefinition } from "@faker-js/faker"
import { ColumnDef } from "@tanstack/react-table"

export interface PhysicianData {
  physName: string,
  org: string,
  dept: string,
  phone: PhoneNumberDefinition,
  fax: PhoneNumberDefinition,
  sent: boolean,
  reqDate: Date,
  respDate: Date,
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
      const getDateString = (date?: Date) => {
        const newDate = date ? new Date(date) : new Date();
        return new Date(newDate.getTime() - newDate.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      };
      return <input disabled title='Status Date' type='date' defaultValue={getDateString(info.getValue() as Date)} />
    }
  },
  {
    accessorKey: "respDate",
    header: "Response Date",
    cell: info => {
      const getDateString = (date?: Date) => {
        const newDate = date ? new Date(date) : new Date();
        return new Date(newDate.getTime() - newDate.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      };
      return <input disabled title='Status Date' type='date' defaultValue={getDateString(info.getValue() as Date)} />
    }
  },
  {
    accessorKey: "note",
    header: "Note",
  },
]