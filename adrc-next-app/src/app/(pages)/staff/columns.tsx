import { PhoneNumberDefinition, faker } from "@faker-js/faker";
import { ColumnDef } from "@tanstack/react-table";

export interface ProfessionalContactData {
  name: string;
  org: string;
  phone: string;
  email: string;
}

export const columns: ColumnDef<ProfessionalContactData>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "org",
    header: "Organization",
  },
  {
    accessorKey: "phone",
    header: "Telephone",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
];
