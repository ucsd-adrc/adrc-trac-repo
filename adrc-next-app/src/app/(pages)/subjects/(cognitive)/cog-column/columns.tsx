import { LinkCell } from "@/components/ui/Cells";
import { DateCell } from "@/components/ui/Cells";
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
    header: props => (
      <span className="nmse-anchor-element">{'MMSE'} 
      <Tooltip anchorSelect=".nmse-anchor-element">
      <div>Mini Mental Status Exam</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'moca',
    header: props => (
      <span className="moca-anchor-element">{'MoCA'} 
      <Tooltip anchorSelect=".moca-anchor-element">
      <div>Montreal Cognitive Assessment</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'drs',
    header: props => (
      <span className="drs-anchor-element">{'DRS'} 
      <Tooltip anchorSelect=".drs-anchor-element">
      <div>Dementia Rating Scale</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'cdr',
    header: props => (
      <span className="cdr-anchor-element">{'CDR'} 
      <Tooltip anchorSelect=".cdr-anchor-element">
      <div>Clinical Dementia Rating</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'immed_1',
    header: props => (
      <span className="lm-i-anchor-element">{'LM\u2011I'} 
      <Tooltip anchorSelect=".lm-i-anchor-element">
      <div>Logical Memory - Immediate Recall</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'delay_1',
    header: props => (
      <span className="lm-d-anchor-element">{'LM\u2011D'} 
      <Tooltip anchorSelect=".lm-d-anchor-element">
      <div>Logical Memory - Delayed Recall</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'immed_2',
    header: props => (
      <span className="cs-i-anchor-element">{'CS\u2011I'} 
      <Tooltip anchorSelect=".cs-i-anchor-element">
      <div>Craft Story - Immediate Recall</div> 
      </Tooltip>
      </span>
      ),
  },
  {
    accessorKey: 'delay_2',
    header: props => (
      <span className="cs-d-anchor-element">{'CS\u2011D'} 
      <Tooltip anchorSelect=".cs-d-anchor-element">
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
