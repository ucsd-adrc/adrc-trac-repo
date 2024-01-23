import React from 'react';
import { useState, useEffect } from "react";
import DataTable from "@/components/ui/DataTable";
import { columns_mri, columns_lp, columns_pet, columns_pulse } from "./columns"

interface Lab_TestingProps {
}

type mri_Data = {
    protocol: string,
    scan_date:string,
    scan_type: string,
    Scanner_location:string,
    scan_available: string,
    VMRIanalyzed:string, 
    Notes:string,
  };

  type lp_Data = {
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

  type pet_Data = {
    protocol: string,
    scan_date:string,
    scan_type: string,
    scan_Avaiable:string,
    Analyzed:string,
    Notes:string,
  }; 

  type pulse_Data = {
    protocol: string,
    Date:string,
    ADRC_Visit:string,
    Notes:string,
  }; 



  

export function Lab_Testing(props: Lab_TestingProps) {
    const [mri_data, mri_setData] = useState<mri_Data[]>([]);
    const [lp_data, lp_setData] = useState<lp_Data[]>([]);
    const [pet_data, pet_setData] = useState<pet_Data[]>([]);
    const [pulse_data, pulse_setData] = useState<pulse_Data[]>([]);




    return (

    <div className="p-4">
   
    
      <h1 className="font-bold mb-4 flex flex-col">MRI Summary</h1>

      <div className='flex border border-black rounded-md shadow-md'>
          <DataTable<mri_Data>
          data={mri_data}
          columns={columns_mri}
          editable={true}
          setData={mri_setData}
          />
      </div>



        <h1 className="font-bold mb-4 flex flex-col">LP Summary</h1>

        <div className='flex border border-black rounded-md shadow-md'>
            <DataTable<lp_Data>
            data={lp_data}
            columns={columns_lp}
            editable={true}
            setData={lp_setData}
            />
        </div>

        <h1 className="font-bold mb-4 flex flex-col">Pet Imaging</h1>

        <div className='flex border border-black rounded-md shadow-md'>
            <DataTable<pet_Data>
            data={pet_data}
            columns={columns_pet}
            editable={true}
            setData={pet_setData}
            />
        </div>

        <h1 className="font-bold mb-4 flex flex-col">Pulse wave Velocity/Blood Pressure and Arterial Stiffness</h1>

        <div className='flex border border-black rounded-md shadow-md'>
            <DataTable<pulse_Data>
            data={pulse_data}
            columns={columns_pulse}
            editable={true}
            setData={pulse_setData}
            />
        </div>

    </div>
    );
  }
  