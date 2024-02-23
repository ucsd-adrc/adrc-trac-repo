import { DateCell, LinkCell } from "@/app/constants";
import { ColumnDef } from "@tanstack/react-table";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { VisitsData } from "@/lib/types";
import { CHECK_OPTIONS_TRANSPORTATION_MAP } from "@/app/constants";

const nurseDatalist = ['Nurse1', 'Nurse2', 'Nurse3'];
const mdNameDatalist = ['MD1', 'MD2', 'MD3'];
const psychometristDatalist = ['Psychometrist1', 'Psychometrist2', 'Psychometrist3'];
const biometristDatalist = ['Biometrist1', 'Biometrist2', 'Biometrist3'];
const confirmation = ['','Yes', 'No'];


export function columns({physicianSearchList, combo_yes_no_na, combo_yes_no_maybe, combo_feedback_letter_sent, combo_comp_made}: {
  physicianSearchList: {[key: number] : string}
  combo_yes_no_na: string[]
  combo_yes_no_maybe: string[]
  combo_feedback_letter_sent: string[]
  combo_comp_made: string[]
}): ColumnDef<VisitsData>[] {
  return [
    { accessorKey: 'yr_in_study', 
      header: 'ADRC Year',
      cell: info => {
        return <input className="w-10" title='adrcYear' type='number' readOnly defaultValue={info.getValue() as string} />
      }   
    },
    { accessorKey: 'uds_yr', 
      header: 'UDS Year',
      cell: info => {
        return <input className="w-10" title='udsYear' type='number' readOnly defaultValue={info.getValue() as string} />
      }
    },
    { accessorKey: 'exam_date', 
      header: 'Nurse Exam Date',
      cell: DateCell<VisitsData> 
    },
    { accessorKey: 'visit_coordinator', 
      header: 'Nurse' ,
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'visit_coordinator'}
          labelPrompt={''}
          datalist={physicianSearchList}
          defaultValue={info.getValue() as string} />
      ),
    },
    { accessorKey: 'neuro_date', 
      header: 'Neuro Date',
      cell: DateCell<VisitsData>
    },
    { accessorKey: 'visit_md', 
      header: 'MD Name',
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'visit_md'}
          labelPrompt={''}
          datalist={physicianSearchList}
          defaultValue={info.getValue() as string} />
      ), 
    },
    { accessorKey: 'psych_date', 
      header: 'Psychometry Date', 
      cell: DateCell<VisitsData>
    },
    { accessorKey: 'visit_psychometrist', 
      header: 'Psychometrist',
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'visit_psychometrist'}
          labelPrompt={''}
          datalist={physicianSearchList}
          defaultValue={info.getValue() as string} />
      ), 
    },
    { accessorKey: 'biometrics_date', 
      header: 'Biometrics Date', 
      cell: DateCell<VisitsData>
    },
    { accessorKey: 'visit_biometrist', 
      header: 'Biometrist',
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'visit_biometrist'}
          labelPrompt={''}
          datalist={physicianSearchList}
          defaultValue={info.getValue() as string} />
      ), 
    },
    { accessorKey: 'ncrad_date_collected', 
      header: 'NCRAD Collected',
      cell: DateCell<VisitsData>
    },
    { accessorKey: 'ncrad_date_sent', 
      header: 'MCRAD Sent',
      cell: DateCell<VisitsData>
    },
    { accessorKey: 'local_lab_date_sent', 
      header: 'Local Lab Sent',
      cell: DateCell<VisitsData>
    },
    { accessorKey: 'note', 
      header: 'Note',
      cell: info => {
        return <input title='Note' type='text' defaultValue={info.getValue() as string} />
      }   
    },
    { accessorKey: 'diagnosis_call_made', 
      header: 'Diagnosis Call Made',
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'diagnosis_call_made'}
          labelPrompt={''}
          datalist={combo_yes_no_na}
          defaultValue={info.getValue() as string} />
      ),
    },
    { accessorKey: 'diagnosis_call_note', 
      header: 'Diagnosis Call Note',
      cell: info => {
        return <input title='Diagnosis Call Note' type='text' defaultValue={info.getValue() as string} />
      }   
    },
    { accessorKey: 'diagnosis_letter_sent', 
      header: 'Diagnosis Letter Sent', 
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'diagnosis_letter_sent'}
          labelPrompt={''}
          datalist={combo_yes_no_na}
          defaultValue={info.getValue() as string} />
      ),
    },
    { accessorKey: 'feedback_letter_sent', 
      header: 'Feedback Letter Sent',
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'feedback_letter_sent'}
          labelPrompt={''}
          datalist={combo_feedback_letter_sent}
          defaultValue={info.getValue() as string} />
      ), 
    },
    { accessorKey: 'apt_letter_sent', 
      header: 'Appointment Letter Sent',
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'apt_letter_sent'}
          labelPrompt={''}
          datalist={combo_yes_no_maybe}
          defaultValue={info.getValue() as string} />
      ), 
    },
    { accessorKey: 'visit_transportation_provided', 
      header: 'Transportation Provided',
      cell: info => (
        <FormField
          inputType="checkbox"
          labelName="visit_transportation_provided"
          labelPrompt=""
          checkOptionsMap={CHECK_OPTIONS_TRANSPORTATION_MAP({
            visit_transportation_provided: info.getValue() as boolean,
          })}
        />
      ),
    },
    { accessorKey: 'compensation_made', 
      header: 'Voucher Offered',
      cell: info => (
        <Dropdown 
          className="text-xs"
          labelName={'compensation_made'}
          labelPrompt={''}
          datalist={combo_comp_made}
          defaultValue={info.getValue() as string} />
      ), 
    },
    { accessorKey: 'compensation_note', 
      header: 'Voucher Note', 
      cell: info => {
        return <input title='Diagnosis Call Note' type='text' defaultValue={info.getValue() as string} />
      }   
    },
  ]
}
