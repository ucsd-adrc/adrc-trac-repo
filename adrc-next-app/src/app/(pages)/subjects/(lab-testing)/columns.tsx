import { DateCell, ENUM_REFERRED_STATUS, ENUM_SCANNER_TYPE, ENUM_YES_NO, LinkCell } from "@/app/constants";
import { ColumnDef } from "@tanstack/react-table";
import Dropdown from "@/components/ui/dropdown";
import { LabLpData, LabMriData, LabPetData, LabPwvData } from "@/lib/types";

const protocolDatalist = ['Protocol1', 'Protocol2', 'Protocol3'];

export function columns_mri({
  protocol_list,
  combo_scanner_availability,
  combo_scanner_type,
  combo_scanner_location,
} : {
  protocol_list: {[key: number] : string}
  combo_scanner_availability: string[]
  combo_scanner_type: string[]
  combo_scanner_location: string[]
}): ColumnDef<LabMriData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: info => {
        return <Dropdown
        className="text-sm"
        labelName={'protocol_id'}
        labelPrompt={''}
        datalist={protocol_list}
        byID
        defaultValue={info.getValue() as string}
      />
      }
    },
    {
      accessorKey: 'mri_scan_available',
      header: 'Scanned',
      cell: info => {
          return <Dropdown
            className="text-sm"
            labelName={'mri_scan_available'}
            labelPrompt={''}
            datalist={combo_scanner_availability}
            defaultValue={info.getValue() as string}
        />
      }
    },
    {
      accessorKey: 'mri_date_scanned',
      header: 'Scan Date',
      cell: DateCell<LabMriData>
    },
    {
      accessorKey: 'mri_scanner_type',
      header: 'Scan Type',
      cell: info => {
          return <Dropdown
          className="text-sm"
          labelName={'mri_scanner_type'}
          labelPrompt={''}
          datalist={combo_scanner_type}
          defaultValue={info.getValue() as string}
      />
      }
    },
    {
      accessorKey: 'mri_scanner_location',
      header: 'Scanner Location',
      cell: info => {
          return <Dropdown
          className="text-sm"
          labelName={'mri_scanner_location'}
          labelPrompt={''}
          datalist={combo_scanner_location}
          defaultValue={info.getValue() as string}
      />
      }
    },
    {
      accessorKey: 'vmri_analyzed',
      header: 'VMRI Analyzed',
      cell: info => {
        return <input className="w-20" title='VMRI Analyzed' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'mri_notes',
      header: 'Notes',
      cell: info => {
        return <input title='Notes' type='text' defaultValue={info.getValue() as string} />
      }
    },
  ]
}

export function columns_lp({
  protocol_list,
} : {
  protocol_list: {[key: number] : string}
}): ColumnDef<LabLpData>[] {
  return [
    {
      accessorKey: 'protocol_id',
      header: 'Protocol',
      cell: info => {
        return <Dropdown
        className="text-sm"
        labelName={'protocol_id'}
        labelPrompt={''}
        datalist={protocol_list}
        byID
        defaultValue={info.getValue() as string}
      />
      }
    },
    {
      accessorKey: 'lp_date_scheduled',
      header: 'Date Scheduled',
      cell: DateCell<LabLpData>
    },
    {
      accessorKey: 'lp_date_extracted',
      header: 'Date Extracted',
      cell: DateCell<LabLpData>
    },
    {
      accessorKey: 'lp_adrc_vis',
      header: 'ADRC Visit',
      cell: info => { 
        return <input className="w-10" title='ADRC Visit' type='number' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'lp_cc_extracted',
      header: 'CC Extracted',
      cell: info => { 
        return <input className="w-20" title='CC Extracted' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'lp_csfid',
      header: 'CSF ID',
      cell: info => { 
        return <input className="w-20" title='CSF ID' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'lp_analyzed',
      header: 'Analyzed',
      cell: info => { 
        return <input className="w-20" title='Analyzed' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'lp_date_ncrad_collected',
      header: 'BioStac Collected',
      cell: DateCell<LabLpData>
    },
    {
      accessorKey: 'lp_date_ncrad_sent',
      header: 'BioStac Sent',
      cell: DateCell<LabLpData>
      /*cell: info => { 
        return <input className="w-20" title='BioStac Sent' type='text' defaultValue={info.getValue() as string} />
      }*/
    },
    {
      accessorKey: 'lp_notes',
      header: 'Notes',
      cell: info => { 
        return <input title='Notes' type='text' defaultValue={info.getValue() as string} />
      }
    },
    {
      accessorKey: 'lp_clinician',
      header: 'Clinician',
      cell: info => { 
        return <input title='Clinician' type='text' defaultValue={info.getValue() as string} />
      }
    },
  ]
}

/*
export const columns_lp: ColumnDef<LabLpData>[] = [
  {
    accessorKey: 'protocol_id',
    header: 'Protocol',
    cell: info => (
      <Dropdown
        className="text-sm"
        labelName={'protocol_id'}
        labelPrompt={''}
        datalist={protocolDatalist}
        defaultValue={info.getValue() as string}
      />
    )
  },
  {
    accessorKey: 'lp_date_scheduled',
    header: 'Date Scheduled',
    cell: DateCell<LabLpData>
  },
  {
    accessorKey: 'lp_date_extracted',
    header: 'Date Extracted',
    cell: DateCell<LabLpData>
  },
  {
    accessorKey: 'lp_adrc_vis',
    header: 'ADRC Visit',
    cell: info => (
      <input className="w-10" title='ADRC Visit' type='number' defaultValue={info.getValue() as string} />
    )
  },
  {
    accessorKey: 'lp_cc_extracted',
    header: 'CC Extracted',
    cell: info => (
      <input className="w-20" title='CC Extracted' type='text' defaultValue={info.getValue() as string} />
    )
  },
  {
    accessorKey: 'lp_csfid',
    header: 'CSF ID',
    cell: info => (
      <input className="w-20" title='CSF ID' type='text' defaultValue={info.getValue() as string} />
    )
  },
  {
    accessorKey: 'lp_analyzed',
    header: 'Analyzed',
    cell: info => (
      <input className="w-20" title='Analyzed' type='text' defaultValue={info.getValue() as string} />
    )
  },
  {
    accessorKey: 'lp_date_ncrad_collected',
    header: 'BioStac Collected',
    cell: DateCell
  },
  {
    accessorKey: 'lp_date_ncrad_sent',
    header: 'BioStac Sent',
    cell: info => (
      <input className="w-20" title='BioStac Sent' type='text' defaultValue={info.getValue() as string} />
    )
  },
  {
    accessorKey: 'lp_date_local_lab_sent',
    header: 'Local Lab Sent',
    cell: info => (
      <input className="w-20" title='Local Lab Sent' type='text' defaultValue={info.getValue() as string} />
    )
  },
  {
    accessorKey: 'lp_notes',
    header: 'Notes',
    cell: info => (
      <input title='Notes' type='text' defaultValue={info.getValue() as string} />
    )
  },
  {
    accessorKey: 'lp_clinician',
    header: 'Clinician',
    cell: info => <input title='Clinician' type='text' defaultValue={info.getValue() as string} />
  }
]
*/

export const columns_pet: ColumnDef<LabPetData>[] = [
  {
    accessorKey: 'protocol_id',
    header: 'Protocol',
    cell: info => (
      <Dropdown
        className="text-sm"
        labelName={'protocol_id'}
        labelPrompt={''}
        datalist={protocolDatalist}
        defaultValue={info.getValue() as string}
      />
    )
  },
  {
    accessorKey: 'pet_date_scanned',
    header: 'Scan Date',
    cell: DateCell<LabPetData>
  },
  {
    accessorKey: 'pet_image_type',
    header: 'Scan Type',
    cell: info => (
      <Dropdown
        className="text-sm"
        labelName={'pet_image_type'}
        labelPrompt={''}
        datalist={ENUM_SCANNER_TYPE}
        defaultValue={info.getValue() as string}
      />
    )
  },
  {
    accessorKey: 'pet_scan_available',
    header: 'Image Available',
    cell: info => (
      <Dropdown
        className="text-sm"
        labelName={'pet_scan_available'}
        labelPrompt={''}
        datalist={ENUM_YES_NO}
        defaultValue={info.getValue() as string}
      />
    )
  },
]

export const columns_pulse: ColumnDef<LabPwvData>[] = [
  {
    accessorKey: 'protocol_id',
    header: 'Protocol',
    cell: info => (
      <Dropdown
        className="text-sm"
        labelName={'protocol_id'}
        labelPrompt={''}
        datalist={protocolDatalist}
        defaultValue={info.getValue() as string}
      />
    )
  },
  {
    accessorKey: 'pwv_date',
    header: 'Date',
    cell: DateCell<LabPwvData>
  },
  {
    accessorKey: 'pwv_adrcvis',
    header: 'ADRC Visit',
    cell: info => (
      <input className="w-10" title='ADRC Visit' type='number' defaultValue={info.getValue() as string} />
    )
  },
  {
    accessorKey: 'pwv_status',
    header: 'Status',
    cell: info => (
      <Dropdown
        className="text-sm"
        labelName={'pwv_status'}
        labelPrompt={''}
        datalist={ENUM_REFERRED_STATUS}
        defaultValue={info.getValue() as string}
      />
    )
  },
  {
    accessorKey: 'pwv_notes',
    header: 'Notes',
    cell: info => (
      <input title='Notes' type='text' defaultValue={info.getValue() as string} />
    )
  },
]
