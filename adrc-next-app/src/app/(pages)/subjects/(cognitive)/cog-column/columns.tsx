import { DateCell, LinkCell } from "@/app/constants";
import { ColumnDef } from "@tanstack/react-table";
import { Tooltip } from 'react-tooltip'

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
    header: props => (
      <span className="lm-i-anchor-element">{'LM\u2011I'} 
      <Tooltip anchorSelect=".lm-i-anchor-element" className="grid grid-cols-[auto-fill,minmax(0,1fr)] ">
      <div>Logical Memory - Immediate Recall</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'delay_1',
    header: props => (
      <span className="lm-d-anchor-element">{'LM\u2011D'} 
      <Tooltip anchorSelect=".lm-d-anchor-element" className="grid grid-cols-[auto-fill,minmax(0,1fr)] ">
      <div>Logical Memory - Delayed Recall</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'immed_2',
    header: props => (
      <span className="cs-i-anchor-element">{'CS\u2011I'} 
      <Tooltip anchorSelect=".cs-i-anchor-element" className="grid grid-cols-[auto-fill,minmax(0,1fr)] ">
      <div>Craft Story - Immediate Recall</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'delay_2',
    header: props => (
      <span className="cs-d-anchor-element">{'CS\u2011D'} 
      <Tooltip anchorSelect=".cs-d-anchor-element" className="grid grid-cols-[auto-fill,minmax(0,1fr)] ">
      <div>Craft Story - Delayed Recall</div> 
      </Tooltip>
      </span>
      ),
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
