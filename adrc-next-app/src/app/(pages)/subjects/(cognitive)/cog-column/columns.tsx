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

export function columns({
  dropdowns
} : {
  dropdowns: string[]
}) : ColumnDef<CognitiveData>[] {
  return [
    {
      accessorKey: 'ardc_visit_number',
      header: 'ADRC Visit #',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'date',
      header: 'Date',
      cell: info => DateCell(info)
    },
    {
      accessorKey: 'mmse',
      header: 'MMSE',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'moca',
      header: 'MOCA',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'drs',
      header: 'DRS',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'cdr',
      header: 'CDR',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'immed_1',
      header: 'LM\u2011I',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'delay_1',
      header: 'LM\u2011D',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'immed_2',
      header: 'CS\u2011I',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'delay_2',
      header: 'CS\u2011D',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'subjective_complaint',
      header: 'Subjective Complaint',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'clinical_impression',
      header: 'Clinical Impression',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'adrc_diagnosis',
      header: 'ADRC Diagnosis',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'source_protocol',
      header: 'Source Protocol',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'comment',
      header: 'Comment',
      cell: info => {
        return <input title='asdfasdfasdfasfd' type='text' defaultValue={info.getValue() as string} />
      }
    },
  ]
}

