'use client'
import React from 'react';
import { useMemo, useEffect, useState } from "react";
import DataTable from "@/components/ui/DataTable";
import { LabMriColumns, LabLpColumns, LabPetColumns, LabPulseColumns } from "@/app/columns"
import { DefaultComboData, DefaultLabMriData, LabMriData, DefaultLabLpData, LabLpData, DefaultLabPetData, LabPetData, DefaultLabPwvData, LabPwvData, ProtocolData } from '@/lib/types';
import { ENDPOINTS, MAIN_PAGES, COMBOS} from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { useColumnData, useComboData } from '@/lib/hooks';

export function Lab_Testing({
  subject_id,
  protocolList,
} : {
  subject_id: number
  protocolList: ProtocolData[]
}) {

  const [localMriData, setLocalMriData, serverMriData, setServerMriData] = useColumnData<LabMriData>(
    subject_id,
    ENDPOINTS.subject_lab_mri,
    DefaultLabMriData
  )
  const [localLpData, setLocalLpData, serverLpData, setServerLpData] = useColumnData<LabLpData>(
    subject_id,
    ENDPOINTS.subject_lab_lp,
    DefaultLabLpData
  )
  const [localPetData, setLocalPetData, serverPetData, setServerPetData] = useColumnData<LabPetData>(
    subject_id,
    ENDPOINTS.subject_lab_pet,
    DefaultLabPetData
  )
  const [localPwvData, setLocalPwvData, serverPwvData, setServerPwvData] = useColumnData<LabPwvData>(
    subject_id,
    ENDPOINTS.subject_lab_pwv,
    DefaultLabPwvData
  )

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

  const emptyComboState = useMemo(() => ({
    [COMBOS.scanner_availability]: [DefaultComboData],
    [COMBOS.scanner_type]: [DefaultComboData],
    [COMBOS.scanner_location]: [DefaultComboData],
    [COMBOS.subject_referred_status]: [DefaultComboData],
    [COMBOS.pet_image_type]: [DefaultComboData]
  }), [])

  const ENUM_COMBOS = useComboData(
    emptyComboState
  )

  return (
    <div className="p-4">
      <h1 className="font-bold mb-4 flex flex-col">MRI Summary</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabMriData>
          localData={localMriData}
          columns={LabMriColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList
          })}
          editable={true}
          setLocalData={setLocalMriData}
          serverData={serverMriData}
          setServerData={setServerMriData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">LP Summary</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabLpData>
          localData={localLpData}
          columns={LabLpColumns({
            protocol_list: protocolSearchList
          })}
          editable={true}
          setLocalData={setLocalLpData}
          serverData={serverLpData}
          setServerData={setServerLpData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">Pet Imaging</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabPetData>
          localData={localPetData}
          columns={LabPetColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList
          })}
          editable={true}
          setLocalData={setLocalPetData}
          serverData={serverPetData}
          setServerData={setServerPetData}
        />
      </div>
      <h1 className="font-bold mb-4 flex flex-col">Pulse wave Velocity/Blood Pressure and Arterial Stiffness</h1>
      <div className='flex border border-black rounded-md shadow-md'>
        <DataTable<LabPwvData>
          localData={localPwvData}
          columns={LabPulseColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList
          })}
          editable={true}
          setLocalData={setLocalPwvData}
          serverData={serverPwvData}
          setServerData={setServerPwvData}
        />
      </div>
    </div>
  );
}
