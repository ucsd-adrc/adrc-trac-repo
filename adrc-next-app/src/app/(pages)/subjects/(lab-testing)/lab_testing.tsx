'use client'
import React from 'react';
import { useMemo, useEffect, useState } from "react";
import DataTable from "@/components/ui/DataTable";
import { columns_mri, columns_lp, columns_pet, columns_pulse } from "@/app/columns"
import { DefaultComboData, DefaultLabMriData, LabMriData, DefaultLabLpData, LabLpData, DefaultLabPetData, LabPetData, DefaultLabPwvData, LabPwvData, ProtocolData } from '@/lib/types';
import { ENDPOINTS, MAIN_PAGES, COMBOS} from "@/app/constants";
import { getDataByID } from "@/lib/functions";

export function Lab_Testing({
  subject_id,
  protocolList,
} : {
  subject_id: number
  protocolList: ProtocolData[]
}) {
    const [mri_data, mri_setData] = useState<LabMriData[]>([]);
    const [lp_data, lp_setData] = useState<LabLpData[]>([]);
    const [pet_data, pet_setData] = useState<LabPetData[]>([]);
    const [pulse_data, pulse_setData] = useState<LabPwvData[]>([]);

    // get protocol list
    const protocolSearchList = useMemo(() => protocolList
    .filter(protocol => protocol.title)
    .sort((a, b) => a.title < b.title ? -1 : 1)
    .reduce((
      acc: { [key: number]: string },
      protocol
    ) => {
      acc[protocol.id] = protocol.title
      return acc
    }, {0: ""}),
      [protocolList]
    )

    // get combo tables
    const [comboScannerAvailability, setComboScannerAvailability] = useState<string[]>([])
    const [comboScannerType, setComboScannerType] = useState<string[]>([])
    const [comboScannerLocation, setComboScannerLocation] = useState<string[]>([])
    const [comboPetImageType, setcomboPetImageType] = useState<string[]>([])
    const [comboSubjectReferredStatus, setComboSubjectReferredStatus] = useState<string[]>([])

    useEffect(() => {
      getDataByID(COMBOS.scanner_availability, ENDPOINTS.combo, DefaultComboData)
      .then(data => setComboScannerAvailability(data.map(entry => entry.enum).sort()))

      getDataByID(COMBOS.scanner_type, ENDPOINTS.combo, DefaultComboData)
      .then(data => setComboScannerType(data.map(entry => entry.enum).sort()))

      getDataByID(COMBOS.scanner_location, ENDPOINTS.combo, DefaultComboData)
      .then(data => setComboScannerLocation(data.map(entry => entry.enum).sort()))

      getDataByID(COMBOS.pet_image_type, ENDPOINTS.combo, DefaultComboData)
      .then(data => setcomboPetImageType(data.map(entry => entry.enum).sort()))

      getDataByID(COMBOS.subject_referred_status, ENDPOINTS.combo, DefaultComboData)
      .then(data => setComboSubjectReferredStatus(data.map(entry => entry.enum).sort()))
    }, [])

    // get mri data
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

    const mriTableColumns = columns_mri({
      protocol_list: protocolSearchList,
      combo_scanner_availability: comboScannerAvailability,
      combo_scanner_type: comboScannerType,
      combo_scanner_location: comboScannerLocation,
    })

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

    const lpTableColumns = columns_lp({
      protocol_list: protocolSearchList,
    })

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

    const petTableColumns = columns_pet({
      protocol_list: protocolSearchList,
      combo_scanner_availability: comboScannerAvailability,
      combo_pet_image_type: comboPetImageType,
    })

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

    const pwvTableColumns = columns_pulse({
      protocol_list: protocolSearchList,
      combo_subject_referred_status: comboSubjectReferredStatus,
    })

  return (
    <div className="p-4">
      <h1 className="font-bold mb-4 flex flex-col">MRI Summary</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabMriData>
          localData={mri_data}
          columns={mriTableColumns}
          editable={true}
          setLocalData={mri_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">LP Summary</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabLpData>
          localData={lp_data}
          columns={lpTableColumns}
          editable={true}
          setLocalData={lp_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">Pet Imaging</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabPetData>
          localData={pet_data}
          columns={petTableColumns}
          editable={true}
          setLocalData={pet_setData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">Pulse wave Velocity/Blood Pressure and Arterial Stiffness</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabPwvData>
          localData={pulse_data}
          columns={pwvTableColumns}
          editable={true}
          setLocalData={pulse_setData}
        />
      </div>
    </div>
  );
}
