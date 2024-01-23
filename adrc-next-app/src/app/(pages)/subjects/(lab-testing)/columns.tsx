import { DateCell, LinkCell } from "@/app/constants";
import { ColumnDef } from "@tanstack/react-table";
import Dropdown from "@/components/ui/dropdown";

export interface mri_Data {
    protocol: string,
    scan_date:string,
    scan_type: string,
    Scanner_location:string,
    scan_available: string,
    VMRIanalyzed:string, 
    Notes:string,
  };

  export interface  lp_Data  {
    protocol: string,
    date_Scheduled:string,
    date_Extracted: string,
    ADRC_Visit:string,
    CC_Extracted:string,
    CSF_ID:string, 
    Analyzed:string,
    Clinician:string,
    NCRAD_Collected:string,
    NCRAD_Sent:string,
    Local_Lab_sent:string,
    Notes:string,
  }; 

  export interface  pet_Data  {
    protocol: string,
    scan_date:string,
    scan_type: string,
    scan_Avaiable:string,
    Analyzed:string,
    Notes:string,
  }; 

  export interface  pulse_Data  {
    protocol: string,
    Date:string,
    ADRC_Visit:string,
    Notes:string,
  }; 


  const confirmation = ['','Yes', 'No'];
  const protocolDatalist = ['Protocol1', 'Protocol2', 'Protocol3'];
  const scanTypeDatalist = ['ScanType1', 'ScanType2', 'ScanType3'];
  const statusDatalist = ['Status1', 'Status2', 'Status3'];

  export const columns_mri: ColumnDef<mri_Data>[] = [
    {
        accessorKey: 'protocol',
        header: 'Protocol',
        cell: info => (
          <Dropdown
            className="text-sm"
            labelName={''}
            labelPrompt={''}
            datalist={protocolDatalist}
          />
        )
      },
      {
        accessorKey: 'scan_date',
        header: 'Scan Date',
        cell: DateCell<mri_Data>
      },
      {
        accessorKey: 'scan_type',
        header: 'Scan Type',
        cell: info => (
          <Dropdown
            className="text-sm"
            labelName={''}
            labelPrompt={''}
            datalist={scanTypeDatalist}
          />
        )
      },
      {
        accessorKey: 'Scanner_location',
        header: 'Scanner Location',
        cell: info => (
          <Dropdown
            className="text-sm"
            labelName={''}
            labelPrompt={''}
            datalist={confirmation}
          />
        )
      },
      {
        accessorKey: 'scan_available',
        header: 'Scan Available',
        cell: info => (
          <Dropdown
            className="text-sm"
            labelName={''}
            labelPrompt={''}
            datalist={confirmation}
          />
        )
      },
      {
        accessorKey: 'VMRIanalyzed',
        header: 'VMRI Analyzed',
        cell: info => (
          <input className="w-20" title='VMRI Analyzed' type='text' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'Notes',
        header: 'Notes',
        cell: info => (
          <input title='Notes' type='text' defaultValue={info.getValue() as string} />
        )
      },
  ]



  export const columns_lp: ColumnDef<lp_Data>[] = [
    {
        accessorKey: 'protocol',
        header: 'Protocol',
        cell: info => (
          <Dropdown
            className="text-sm"
            labelName={''}
            labelPrompt={''}
            datalist={protocolDatalist}
          />
        )
      },
      {
        accessorKey: 'date_Scheduled',
        header: 'Date Scheduled',
        cell: DateCell<lp_Data>
      },
      {
        accessorKey: 'date_Extracted',
        header: 'Date Extracted',
        cell: DateCell<lp_Data>
      },
      {
        accessorKey: 'ADRC_Visit',
        header: 'ADRC Visit',
        cell: info => (
          <input className="w-10" title='ADRC Visit' type='number' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'CC_Extracted',
        header: 'CC Extracted',
        cell: info => (
          <input className="w-20" title='CC Extracted' type='text' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'CSF_ID',
        header: 'CSF ID',
        cell: info => (
          <input className="w-20" title='CSF ID' type='text' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'Clinician',
        header: 'Clinician',
        cell: info => (
          <input className="w-20" title='Clinician' type='text' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'Analyzed',
        header: 'Analyzed',
        cell: info => (
          <input className="w-20" title='Analyzed' type='text' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'NCRAD_Collected',
        header: 'NCRAD Collected',
        cell: info => (
          <input className="w-20" title='NCRAD Collected' type='text' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'NCRAD_Sent',
        header: 'NCRAD Sent',
        cell: info => (
          <input className="w-20" title='NCRAD Sent' type='text' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'Local_Lab_sent',
        header: 'Local Lab Sent',
        cell: info => (
          <input className="w-20" title='Local Lab Sent' type='text' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'Notes',
        header: 'Notes',
        cell: info => (
          <input title='Notes' type='text' defaultValue={info.getValue() as string} />
        )
      },
  ]

  export const columns_pet: ColumnDef<pet_Data>[] = [
    {
        accessorKey: 'protocol',
        header: 'Protocol',
        cell: info => (
          <Dropdown
            className="text-sm"
            labelName={''}
            labelPrompt={''}
            datalist={protocolDatalist}
          />
        )
      },
      {
        accessorKey: 'scan_date',
        header: 'Scan Date',
        cell: DateCell<pet_Data>
      },
      {
        accessorKey: 'scan_type',
        header: 'Scan Type',
        cell: info => (
            <Dropdown
              className="text-sm"
              labelName={''}
              labelPrompt={''}
              datalist={scanTypeDatalist}
            />
          )
      },
      {
        accessorKey: 'scan_Available',
        header: 'Scan Available',
        cell: info => (
            <Dropdown
              className="text-sm"
              labelName={''}
              labelPrompt={''}
              datalist={confirmation}
            />
          )
      },
      {
        accessorKey: 'Analyzed',
        header: 'Analyzed',
        cell: info => (
          <Dropdown
              className="text-sm"
              labelName={''}
              labelPrompt={''}
              datalist={confirmation}
            />
        )
      },
      {
        accessorKey: 'Notes',
        header: 'Notes',
        cell: info => (
          <input title='Notes' type='text' defaultValue={info.getValue() as string} />
        )
      },
  ]

  export const columns_pulse: ColumnDef<pulse_Data>[] = [
    {
        accessorKey: 'protocol',
        header: 'Protocol',
        cell: info => (
          <Dropdown
            className="text-sm"
            labelName={''}
            labelPrompt={''}
            datalist={protocolDatalist}
          />
        )
      },
      {
        accessorKey: 'Date',
        header: 'Date',
        cell: DateCell<pulse_Data>
      },
      {
        accessorKey: 'ADRC_Visit',
        header: 'ADRC Visit',
        cell: info => (
          <input className="w-10" title='ADRC Visit' type='number' defaultValue={info.getValue() as string} />
        )
      },
      {
        accessorKey: 'Notes',
        header: 'Notes',
        cell: info => (
          <input title='Notes' type='text' defaultValue={info.getValue() as string} />
        )
      },
  ]