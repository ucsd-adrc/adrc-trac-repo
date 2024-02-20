import React from 'react';
import { useState } from "react";
import DataTable from "@/components/ui/DataTable";
import { columns_mri, columns_lp, columns_pet, columns_pulse } from "./columns"
import { LabMriData, LabLpData, LabPetData, LabPwvData } from '@/lib/types';

export function Lab_Testing() {
    const [mri_data, mri_setData] = useState<LabMriData[]>([]);
    const [lp_data, lp_setData] = useState<LabLpData[]>([]);
    const [pet_data, pet_setData] = useState<LabPetData[]>([]);
    const [pulse_data, pulse_setData] = useState<LabPwvData[]>([]);

  return (
    <div className="p-4">
      <h1 className="font-bold mb-4 flex flex-col">MRI Summary</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabMriData>
          localData={mri_data}
          columns={columns_mri}
          editable={true}
          setLocalData={mri_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">LP Summary</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabLpData>
          localData={lp_data}
          columns={columns_lp}
          editable={true}
          setLocalData={lp_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">Pet Imaging</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabPetData>
          localData={pet_data}
          columns={columns_pet}
          editable={true}
          setLocalData={pet_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">Pulse wave Velocity/Blood Pressure and Arterial Stiffness</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabPwvData>
          localData={pulse_data}
          columns={columns_pulse}
          editable={true}
          setLocalData={pulse_setData}
        />
      </div>
    </div>
  );
}
