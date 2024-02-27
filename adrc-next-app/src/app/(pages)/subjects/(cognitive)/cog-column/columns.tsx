import { LinkCell } from "@/components/ui/Cells";
import { DateCell } from "@/components/ui/Cells";
import { ColumnDef } from "@tanstack/react-table";
import { Tooltip } from 'react-tooltip'

export interface CognitiveData {
  subject_id: number,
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

export function columns({} : {}) : ColumnDef<CognitiveData>[] {
  return [
    {
      accessorKey: 'yr_in_study',
      header: 'ADRC Visit #',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'visit_date', // CHANGE TO visit_date
      header: 'Date',
      cell: DateCell<CognitiveData>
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
      cell: info => {
        return <input className="w-10" title='MMSE' type='text' defaultValue={info.getValue() as string
        } />
      }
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
      cell: info => {
        return <input className="w-10" title='MoCA' type='text' defaultValue={info.getValue() as string
        } />
      }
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
      cell: info => {
        return <input className="w-10" title='DRS' type='text' defaultValue={info.getValue() as string
        } />
      }
    },
    {
      accessorKey: 'cdr_glob',
      header: props => (
        <span className="cdr-anchor-element">{'CDR'} 
        <Tooltip anchorSelect=".cdr-anchor-element">
        <div>Clinical Dementia Rating</div> 
        </Tooltip>
        </span>
      ),
      cell: info => {
        return <input className="w-10" title='CDR' type='text' defaultValue={info.getValue() as string
        } />
      }
    },
    {
      accessorKey: 'lm_immediate_recall',
      header: props => (
        <span className="lm-i-anchor-element">{'LM\u2011I'} 
        <Tooltip anchorSelect=".lm-i-anchor-element">
        <div>Logical Memory - Immediate Recall</div> 
        </Tooltip>
        </span>
      ),
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'lm_delayed_recall',
      header: props => (
        <span className="lm-d-anchor-element">{'LM\u2011D'} 
        <Tooltip anchorSelect=".lm-d-anchor-element">
        <div>Logical Memory - Delayed Recall</div> 
        </Tooltip>
        </span>
      ),
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'cs_immediate_recall',
      header: props => (
        <span className="cs-i-anchor-element">{'CS\u2011I'} 
        <Tooltip anchorSelect=".cs-i-anchor-element">
        <div>Craft Story - Immediate Recall</div> 
        </Tooltip>
        </span>
      ),
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'cs_delayed_recall',
      header: props => (
        <span className="cs-d-anchor-element">{'CS\u2011D'} 
        <Tooltip anchorSelect=".cs-d-anchor-element">
        <div>Craft Story - Delayed Recall</div> 
        </Tooltip>
        </span>
      ),
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'subjective_complaint',
      header: 'Subjective Complaint',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'neuro_dx',
      header: 'Clinical Impression',
      cell: info => {
        return <input title='Clinical Impression' type='text' defaultValue={info.getValue() as string
        } />
      }
    },
    {
      accessorKey: 'dx',
      header: 'ADRC Diagnosis',
      cell: info => {
        return <input title='ADRC Diagnosis' type='text' defaultValue={info.getValue() as string
        } />
      }
    },
    {
      accessorKey: 'source_protocol',
      header: 'Source Protocol',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
    {
      accessorKey: 'cog_comment',
      header: 'Comment',
      cell: info => {
        return <div>{info.getValue() as string}</div>
      }
    },
  ]
};
