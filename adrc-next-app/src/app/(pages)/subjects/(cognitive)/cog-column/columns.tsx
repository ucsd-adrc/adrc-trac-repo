import { DateCell, LinkCell } from "@/app/constants";
import { ColumnDef } from "@tanstack/react-table";

export interface CognitiveData {
  ardc_visit_number: string,
  date: string,
  mmse: number,
  moca: number,
  drs: number,
  cdr: number,
  immed_1: number,
  delay_1: number,
  immed_2: number,
  delay_2: number,
  subjective_complaint: string,
  clinical_impression: string,
  adrc_diagnosis: string,
  source_protocol: string,
  comment: string
}

export const columns: ColumnDef<CognitiveData>[] = [
  {
    accessorKey: 'ardc_visit_number',
    header: 'ADRC Visit #',
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: info => DateCell(info)
  },
  {
    accessorKey: 'mmse',
    header: 'MMSE',
  },
  {
    accessorKey: 'moca',
    header: 'MOCA',
  },
  {
    accessorKey: 'drs',
    header: 'DRS',
  },
  {
    accessorKey: 'cdr',
    header: 'CDR',
  },
  {
    accessorKey: 'immed_1',
    header: 'LM\u2011I',
  },
  {
    accessorKey: 'delay_1',
    header: 'LM\u2011D',
  },
  {
    accessorKey: 'immed_2',
    header: 'CS\u2011I',
  },
  {
    accessorKey: 'delay_2',
    header: 'CS\u2011D',
  },
  {
    accessorKey: 'subjective_complaint',
    header: 'Subjective Complaint',
  },
  {
    accessorKey: 'clinical_impression',
    header: 'Clinical Impression',
  },
  {
    accessorKey: 'adrc_diagnosis',
    header: 'ADRC Diagnosis',
  },
  {
    accessorKey: 'source_protocol',
    header: 'Source Protocol',
  },
  {
    accessorKey: 'comment',
    header: 'Comment',
  },
];
