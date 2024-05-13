"use client";
import React from "react";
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
} from "@/lib/types";
import { getRefPhysicianName } from "@/lib/functions";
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
          subjectID={subject_id}
          defaultData={DefaultLabMriData}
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
          subjectID={subject_id}
          defaultData={DefaultLabLpData}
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
          subjectID={subject_id}
          defaultData={DefaultLabPetData}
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
          subjectID={subject_id}
          defaultData={DefaultLabPwvData}
          editable={true}
        />
      </div>
    </div>
  );
}
