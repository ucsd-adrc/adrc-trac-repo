'use client'
import React from 'react';
import { useEffect, useState } from "react";
import DataTable from "@/components/ui/DataTable";
import { columns_mri, columns_lp, columns_pet, columns_pulse } from "./columns"
import { DefaultLabMriData, LabMriData, DefaultLabLpData, LabLpData, DefaultLabPetData, LabPetData, DefaultLabPwvData, LabPwvData } from '@/lib/types';
import { ENDPOINTS, ENUM_REFERRED_STATUS, MAIN_PAGES} from "@/app/constants";
import { getDataByID } from "@/lib/functions";


export function Lab_Testing({
  subject_id
} : {
  subject_id: number
}) {
    const [mri_data, mri_setData] = useState<LabMriData[]>([]);
    const [lp_data, lp_setData] = useState<LabLpData[]>([]);
    const [pet_data, pet_setData] = useState<LabPetData[]>([]);
    const [pulse_data, pulse_setData] = useState<LabPwvData[]>([]);

    useEffect(() => {
      (async () => {
        const mriData = await getDataByID<LabMriData>(
          subject_id,
          ENDPOINTS.subject_lab_mri,
          {
            ...DefaultLabMriData, 
            subject_id: subject_id
          } 
        )
  
        if (JSON.stringify(mriData) === JSON.stringify([DefaultLabMriData])) {
          mri_setData([])
          return
        }
  
        // convert from JSON results --> table data
        const table_data: LabMriData[] = mriData.map(mriDataEntry => ({
          ...mriDataEntry,
          link: `${MAIN_PAGES.Subjects}?id=${mriDataEntry.subject_id}`,
          del: ''
        }))
  
        mri_setData(table_data)
      })()
    }, [subject_id])

    useEffect(() => {
      (async () => {
        const lpData = await getDataByID<LabLpData>(
          subject_id,
          ENDPOINTS.subject_lab_lp,
          {
            ...DefaultLabLpData, 
            subject_id: subject_id
          } 
        )
  
        if (JSON.stringify(lpData) === JSON.stringify([DefaultLabLpData])) {
          lp_setData([])
          return
        }
  
        // convert from JSON results --> table data
        const table_data: LabLpData[] = lpData.map(lpDataEntry => ({
          ...lpDataEntry,
          link: `${MAIN_PAGES.Subjects}?id=${lpDataEntry.subject_id}`,
          del: ''
        }))
  
        lp_setData(table_data)
      })()
    }, [subject_id])

    useEffect(() => {
      (async () => {
        const petData = await getDataByID<LabPetData>(
          subject_id,
          ENDPOINTS.subject_lab_pet,
          {
            ...DefaultLabPetData, 
            subject_id: subject_id
          } 
        )
  
        if (JSON.stringify(petData) === JSON.stringify([DefaultLabPetData])) {
          pet_setData([])
          return
        }
  
        // convert from JSON results --> table data
        const table_data: LabPetData[] = petData.map(petDataEntry => ({
          ...petDataEntry,
          link: `${MAIN_PAGES.Subjects}?id=${petDataEntry.subject_id}`,
          del: ''
        }))
  
        pet_setData(table_data)
      })()
    }, [subject_id])

    useEffect(() => {
      (async () => {
        const pwvData = await getDataByID<LabPwvData>(
          subject_id,
          ENDPOINTS.subject_lab_pwv,
          {
            ...DefaultLabPwvData, 
            subject_id: subject_id
          } 
        )
  
        if (JSON.stringify(pwvData) === JSON.stringify([DefaultLabPwvData])) {
          pulse_setData([])
          return
        }
  
        // convert from JSON results --> table data
        const table_data: LabPwvData[] = pwvData.map(pwvDataEntry => ({
          ...pwvDataEntry,
          link: `${MAIN_PAGES.Subjects}?id=${pwvDataEntry.subject_id}`,
          del: ''
        }))
  
        pulse_setData(table_data)
      })()
    }, [subject_id])

    const [comboReferralSrc, setComboReferralSrc] = useState<string[]>([])
    const [comboSubjectReferredStatus, setComboSubjectReferredStatus] = useState<string[]>([])
    useEffect(() => {
        getDataByID(COMBOS.referral_src, ENDPOINTS.combo, DefaultComboData)
        .then(data => setComboReferralSrc(data.map(entry => entry.enum).sort()))

        getDataByID(COMBOS.subject_referred_status, ENDPOINTS.combo, DefaultComboData)
        .then(data => setComboSubjectReferredStatus(data.map(entry => entry.enum).sort()))
    }, [])


  return (
    <div className="p-4">
      <h1 className="font-bold mb-4 flex flex-col">MRI Summary</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabMriData>
          data={mri_data}
          columns={columns_mri}
          editable={true}
          setData={mri_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">LP Summary</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabLpData>
          data={lp_data}
          columns={columns_lp}
          editable={true}
          setData={lp_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">Pet Imaging</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabPetData>
          data={pet_data}
          columns={columns_pet}
          editable={true}
          setData={pet_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">Pulse wave Velocity/Blood Pressure and Arterial Stiffness</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabPwvData>
          data={pulse_data}
          columns={columns_pulse}
          editable={true}
          setData={pulse_setData}
        />
      </div>
    </div>
  );
}
