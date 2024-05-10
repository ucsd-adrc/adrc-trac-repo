"use client";
import React, { useEffect, useState } from "react";
import { useMemo } from "react";
import DataTable from "@/components/ui/DataTable";
import { LabMriColumns, LabLpColumns, LabPetColumns, LabPulseColumns } from "@/app/columns";
import {
  DefaultLabMriData,
  LabMriData,
  DefaultLabLpData,
  LabLpData,
  DefaultLabPetData,
  LabPetData,
  DefaultLabPwvData,
  LabPwvData,
  ProtocolData,
  StaffData,
  DefaultRequiredLabRecordsData,
} from "@/lib/types";
import { getDataByID, getRefPhysicianName } from "@/lib/functions";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { useTableData, useComboData } from "@/lib/hooks";

export function Lab_Testing({
  subject_id,
  protocolList,
  staffList,
}: {
  subject_id: number;
  protocolList: ProtocolData[];
  staffList: StaffData[];
}) {
  const mriTableData = useTableData<LabMriData>(subject_id, ENDPOINTS.subject_lab_mri, DefaultLabMriData);
  const lpTableData = useTableData<LabLpData>(subject_id, ENDPOINTS.subject_lab_lp, DefaultLabLpData);
  const petTableData = useTableData<LabPetData>(subject_id, ENDPOINTS.subject_lab_pet, DefaultLabPetData);
  const pwvTableData = useTableData<LabPwvData>(subject_id, ENDPOINTS.subject_lab_pwv, DefaultLabPwvData);

  // query endpoint for requiredLabRecord data and transform into useful data structure
  const defaultMap = useMemo(
    () => ({
      mri: [] as number[],
      pwv: [] as number[],
      pet_amyloid: [] as number[],
      pet_tau: [] as number[],
      lumbar_puncture: [] as number[],
    }),
    [],
  );
  const [requiredLabRecordsMap, setRequiredLabRecordsMap] = useState(defaultMap);
  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.subject_procedures_qa, DefaultRequiredLabRecordsData)
      .then((arr) =>
        arr.reduce(
          (
            acc,
            { protocol_id, require_mri, require_pwv, require_pet_amyloid, require_pet_tau, require_lumbar_puncture },
          ) => (
            require_mri ? acc["mri"].push(protocol_id) : 0,
            require_pwv ? acc["pwv"].push(protocol_id) : 0,
            require_pet_amyloid ? acc["pet_amyloid"].push(protocol_id) : 0,
            require_pet_tau ? acc["pet_tau"].push(protocol_id) : 0,
            require_lumbar_puncture ? acc["lumbar_puncture"].push(protocol_id) : 0,
            acc
          ),
          defaultMap,
        ),
      )
      .then((map) => setRequiredLabRecordsMap(map));
  }, [defaultMap, subject_id]);

  // get protocol list
  const protocolSearchList = useMemo(
    () =>
      protocolList
        .filter((protocol) => protocol.title)
        .sort((a, b) => (a.title < b.title ? -1 : 1))
        .reduce(
          (acc: { [key: number]: string }, protocol) => {
            acc[protocol.id] = protocol.title;
            return acc;
          },
          { 0: "" },
        ),
    [protocolList],
  );

  const physicianSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_active)
        .map(getRefPhysicianName)
        .sort(),
    [staffList],
  );

  const comboTableNames = useMemo(
    () => [
      COMBOS.scanner_availability,
      COMBOS.scanner_type,
      COMBOS.scanner_location,
      COMBOS.subject_referred_status,
      COMBOS.pet_image_type,
      COMBOS.yes_no,
    ],
    [],
  );

  const ENUM_COMBOS = useComboData(comboTableNames);

  return (
    <div className="p-4">
      <h1 className="mb-4 flex flex-col font-bold">MRI Summary</h1>
      <div className="flex ">
        <DataTable<LabMriData>
          initialData={mriTableData}
          endpoint={ENDPOINTS.subject_lab_mri}
          columns={LabMriColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
          })}
          initialPageSize={5}
          editable={true}
        />
      </div>
      <h1 className="mb-4 flex flex-col font-bold">LP Summary</h1>
      <div className="flex">
        <DataTable<LabLpData>
          initialData={lpTableData}
          endpoint={ENDPOINTS.subject_lab_lp}
          columns={LabLpColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
            clinician_list: physicianSearchList,
          })}
          initialPageSize={5}
          editable={true}
        />
      </div>
      <h1 className="mb-4 flex flex-col font-bold">Pet Imaging</h1>
      <div className="flex">
        <DataTable<LabPetData>
          initialData={petTableData}
          endpoint={ENDPOINTS.subject_lab_pet}
          columns={LabPetColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
          })}
          initialPageSize={5}
          editable={true}
        />
      </div>
      <h1 className="mb-4 flex flex-col font-bold">Pulse wave Velocity/Blood Pressure and Arterial Stiffness</h1>
      <div className="flex">
        <DataTable<LabPwvData>
          initialData={pwvTableData}
          endpoint={ENDPOINTS.subject_lab_pwv}
          columns={LabPulseColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
          })}
          initialPageSize={5}
          editable={true}
        />
      </div>
    </div>
  );
}
