"use client";
import React, { ReactNode, useEffect, useState } from "react";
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
import { useTableData, useComboData, useRequiredLabRecordsMap } from "@/lib/hooks";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { Tooltip } from "react-tooltip";
import { cn } from "@/lib/utils";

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

  const requiredLabRecordsMap = useRequiredLabRecordsMap(subject_id);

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
    <div className="space-y-10 p-4">
      <TableWrapper
        procedureType="MRI"
        requiredLabRecordProtocolIds={requiredLabRecordsMap.mri}
        existingEntries={mriTableData.map(({ protocol_id }) => protocol_id)}
        protocolSearchList={protocolSearchList}
      >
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
      </TableWrapper>

      <TableWrapper
        procedureType="LP"
        requiredLabRecordProtocolIds={requiredLabRecordsMap.lumbar_puncture}
        existingEntries={lpTableData.map(({ protocol_id }) => protocol_id)}
        protocolSearchList={protocolSearchList}
      >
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
      </TableWrapper>

      <TableWrapper
        procedureType="PET"
        requiredLabRecordProtocolIds={requiredLabRecordsMap.pet_amyloid}
        requiredLabRecordProtocolIds2={requiredLabRecordsMap.pet_tau}
        existingEntries={petTableData
          .filter(({ combo_pet_image_type }) => (combo_pet_image_type = "amy"))
          .map(({ protocol_id }) => protocol_id)}
        existingEntries2={petTableData
          .filter(({ combo_pet_image_type }) => (combo_pet_image_type = "tau"))
          .map(({ protocol_id }) => protocol_id)}
        protocolSearchList={protocolSearchList}
      >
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
      </TableWrapper>

      <TableWrapper
        procedureType="PWV"
        requiredLabRecordProtocolIds={requiredLabRecordsMap.pwv}
        existingEntries={pwvTableData.map(({ protocol_id }) => protocol_id)}
        protocolSearchList={protocolSearchList}
      >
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
      </TableWrapper>
    </div>
  );
}

function TableWrapper({
  procedureType,
  requiredLabRecordProtocolIds,
  requiredLabRecordProtocolIds2,
  protocolSearchList,
  existingEntries = [],
  existingEntries2 = [],
  children: table,
}: {
  procedureType: "MRI" | "PWV" | "LP" | "PET";
  requiredLabRecordProtocolIds: number[];
  requiredLabRecordProtocolIds2?: number[];
  protocolSearchList: { [key: number]: string };
  existingEntries: number[];
  existingEntries2?: number[];
  children: ReactNode;
}) {
  const tooltipName = `${procedureType.toLowerCase()}-tooltip`;

  return (
    <div>
      <h1 className="mb-4 flex justify-between font-bold">
        {procedureType} Summary
        <InformationCircleIcon
          className={cn(
            `${tooltipName} h-8 rounded-md border border-black px-5`,
            requiredLabRecordProtocolIds.length ? "bg-red-200" : "bg-gray-100",
          )}
        />
      </h1>
      <Tooltip className="z-10" anchorSelect={`.${tooltipName}`} place="left">
        {procedureType === "PET" ? (
          <>
            Subject marked enrolled/completed in the following protocols that require {procedureType} (tau) records:
            <ul className="list-disc pl-8">
              {requiredLabRecordProtocolIds
                .filter((protocol_id) => existingEntries.includes(protocol_id))
                .map((protocol_id) => (
                  <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>
                ))}
            </ul>
            Subject marked enrolled/completed in the following protocols that require {procedureType} (amyloid) records:
            <ul className="list-disc pl-8">
              {requiredLabRecordProtocolIds2
                ?.filter((protocol_id) => !existingEntries2?.includes(protocol_id))
                .map((protocol_id) => <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>)}
            </ul>
          </>
        ) : (
          <>
            Subject marked enrolled/completed in the following protocols that require {procedureType} records:
            <ul className="list-disc pl-8">
              {requiredLabRecordProtocolIds
                .filter((protocol_id) => !existingEntries.includes(protocol_id))
                .map((protocol_id) => (
                  <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>
                ))}
            </ul>
          </>
        )}
      </Tooltip>
      <div className="flex rounded-md border border-black shadow-md">{table}</div>
    </div>
  );
}
