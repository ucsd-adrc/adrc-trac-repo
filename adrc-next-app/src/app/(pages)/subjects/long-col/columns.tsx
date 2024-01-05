import { DateCell, LinkCell } from "@/app/constants";
import { ColumnDef } from "@tanstack/react-table";
import Dropdown from "@/components/ui/dropdown";

const nurseDatalist = ['Nurse1', 'Nurse2', 'Nurse3'];
const mdNameDatalist = ['MD1', 'MD2', 'MD3'];
const psychometristDatalist = ['Psychometrist1', 'Psychometrist2', 'Psychometrist3'];
const biometristDatalist = ['Biometrist1', 'Biometrist2', 'Biometrist3'];
const confirmation = ['Yes', 'No'];

export interface VisitData {
    adrcYear: string,
    udsYear: string,
    nurseExamDate: string,
    nurse: string,
    neuroDate: string,
    mdName: string,
    psychometryDate: string,
    psychometrist: string,
    biometricsDate: string,
    biometrist: string,
    ncradCollected: string,
    mcradSent: string,
    localLabSent: string,
    note: string,
    diagnosisCallMade: string,
    diagnosisCallNote: string,
    diagnosisLetterSent: string,
    feedbackLetterSent: string,
    appointmentLetterSent: string,
    transportationProvided: string,
    voucherOffered: string,
    voucherNote: string,
  };

export const columns: ColumnDef<VisitData>[] = [
    { accessorKey: 'adrcYear', 
       header: 'ADRC Year',
       cell: info => {
        return <input className="w-10" title='adrcYear' type='number' defaultValue={info.getValue() as string} />
     }   
    },
    { accessorKey: 'udsYear', header: 'UDS Year' },
    { accessorKey: 'nurseExamDate', 
    header: 'Nurse Exam Date',
    cell: DateCell<VisitData>
  },
    { 
      accessorKey: 'nurse', 
      header: 'Nurse' ,
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={nurseDatalist} />
      ),
    },
    { accessorKey: 'neuroDate', 
    header: 'Neuro Date',
    cell: DateCell<VisitData>
   },
    { 
      accessorKey: 'mdName', 
      header: 'MD Name',
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={mdNameDatalist} />
      ), 
    
    },
    { accessorKey: 'psychometryDate', header: 'Psychometry Date' },
    { 
      accessorKey: 'psychometrist', 
      header: 'Psychometrist',
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={psychometristDatalist} />
      ), 
    },
    { accessorKey: 'biometricsDate', header: 'Biometrics Date' },
    { 
      accessorKey: 'biometrist', 
      header: 'Biometrist',
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={biometristDatalist} />
      ), 
    },
    { accessorKey: 'ncradCollected', 
    header: 'NCRAD Collected',
    cell: DateCell<VisitData>
    },
    { accessorKey: 'mcradSent', 
      header: 'MCRAD Sent',
      cell: DateCell<VisitData>
    },
    { accessorKey: 'localLabSent', 
      header: 'Local Lab Sent',
      cell: DateCell<VisitData>
    },
    { accessorKey: 'note', 
      header: 'Note',
       cell: info => {
       return <input title='Note' type='text' defaultValue={info.getValue() as string
      } />
    }   
  },
    { 
      accessorKey: 'diagnosisCallMade', 
      header: 'Diagnosis Call Made',
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={confirmation} />
      ),
    },
    { accessorKey: 'diagnosisCallNote', 
    header: 'Diagnosis Call Note',
    cell: info => {
      return <input title='Diagnosis Call Note' type='text' defaultValue={info.getValue() as string
     } />
   }   
    },
    { 
      accessorKey: 'diagnosisLetterSent', 
      header: 'Diagnosis Letter Sent', 
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={confirmation} />
      ),
    },
    { 
      accessorKey: 'feedbackLetterSent', 
      header: 'Feedback Letter Sent',
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={confirmation} />
      ), 
    },
    { 
      accessorKey: 'appointmentLetterSent', 
      header: 'Appointment Letter Sent',
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={confirmation} />
      ), 
    },
    { accessorKey: 'transportationProvided', header: 'Transportation Provided' },
    { 
      accessorKey: 'voucherOffered', 
      header: 'Voucher Offered',
      cell: info => (
        <Dropdown labelName={''} labelPrompt={''} datalist={confirmation} />
      ), 
    },
    { accessorKey: 'voucherNote', 
    header: 'Voucher Note', 
    cell: info => {
      return <input title='Diagnosis Call Note' type='text' defaultValue={info.getValue() as string
     } />
   }   
  },
  ];
  
