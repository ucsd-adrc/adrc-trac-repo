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
  DefaultRequiredLabRecordsData,
} from "@/lib/types";
import { getDataByID, getRefPhysicianName } from "@/lib/functions";
import { ENDPOINTS, COMBOS, ENROLLED_COMPLETED } from "@/app/constants";
import { useTableData, useComboData } from "@/lib/hooks";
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
        arr
          .filter(({ subject_referred_status_combo }) => ENROLLED_COMPLETED.includes(subject_referred_status_combo))
          .reduce(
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
    <div className="space-y-10 p-4">
      <div>
        <h1 className="mb-4 flex justify-between font-bold">
          MRI Summary
          <InformationCircleIcon
            className={cn(
              "mri-summary-tooltip h-8 rounded-md border border-black px-5",
              requiredLabRecordsMap.mri.length ? "bg-red-200" : "bg-gray-100",
            )}
          />
        </h1>
        <Tooltip className="z-10" anchorSelect=".mri-summary-tooltip" place="left">
          Subject marked enrolled/completed in the following protocols that require MRI records:
          <ul className="list-disc pl-8">
            {requiredLabRecordsMap.mri.map((protocol_id) => (
              <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>
            ))}
          </ul>
        </Tooltip>
        <div className="flex rounded-md border border-black shadow-md">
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
      </div>

      <div>
        <TableWrapper
          procedureType="MRI"
          requiredLabRecordProtocolIds={requiredLabRecordsMap.mri}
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
      </div>

      <div>
        <h1 className="mb-4 flex justify-between font-bold">
          PET Imaging
          <InformationCircleIcon
            className={cn(
              "pet-summary-tooltip h-8 rounded-md border border-black px-5",
              requiredLabRecordsMap.pet_amyloid.length + requiredLabRecordsMap.pet_tau.length
                ? "bg-red-200"
                : "bg-gray-100",
            )}
          />
        </h1>
        <Tooltip className="z-10" anchorSelect=".pet-summary-tooltip" place="left">
          Subject marked enrolled/completed in the following protocols that require PET (amyloid) records:
          <ul className="list-disc pl-8">
            {requiredLabRecordsMap.pet_amyloid.map((protocol_id) => (
              <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>
            ))}
          </ul>
          Subject marked enrolled/completed in the following protocols that require PET (tau) records:
          <ul className="list-disc pl-8">
            {requiredLabRecordsMap.pet_tau.map((protocol_id) => (
              <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>
            ))}
          </ul>
        </Tooltip>
        <div className="flex rounded-md border border-black shadow-md">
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
      </div>

      <div>
        <h1 className="mb-4 flex justify-between font-bold">
          Pulse wave Velocity/Blood Pressure and Arterial Stiffness
          <InformationCircleIcon
            className={cn(
              "pwv-summary-tooltip h-8 rounded-md border border-black px-5",
              requiredLabRecordsMap.pwv.length ? "bg-red-200" : "bg-gray-100",
            )}
          />
        </h1>
        <Tooltip className="z-10" anchorSelect=".pwv-summary-tooltip" place="left">
          Subject marked enrolled/completed in the following protocols that require PWV records:
          <ul className="list-disc pl-8">
            {requiredLabRecordsMap.pwv.map((protocol_id) => (
              <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>
            ))}
          </ul>
        </Tooltip>
        <div className="flex rounded-md border border-black shadow-md">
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
    </div>
  );
}

function TableWrapper({
  procedureType,
  requiredLabRecordProtocolIds,
  requiredLabRecordProtocolIds2,
  protocolSearchList,
  children: table,
}: {
  procedureType: "MRI" | "PWV" | "LP" | "PET";
  requiredLabRecordProtocolIds: number[];
  requiredLabRecordProtocolIds2?: number[];
  protocolSearchList: { [key: number]: string };
  children: ReactNode;
}) {
  const tooltipName = `${procedureType}-tooltip`;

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
      <Tooltip className="z-10" anchorSelect={tooltipName} place="left">
        {procedureType === "PET" ? (
          <>
            Subject marked enrolled/completed in the following protocols that require {procedureType} (tau) records:
            <ul className="list-disc pl-8">
              {requiredLabRecordProtocolIds.map((protocol_id) => (
                <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>
              ))}
            </ul>
            Subject marked enrolled/completed in the following protocols that require {procedureType} (amyloid) records:
            <ul className="list-disc pl-8">
              {requiredLabRecordProtocolIds2?.map((protocol_id) => (
                <li key={protocol_id}>{protocolSearchList[protocol_id]}</li>
              ))}
            </ul>
          </>
        ) : (
          <>
            Subject marked enrolled/completed in the following protocols that require {procedureType} records:
            <ul className="list-disc pl-8">
              {requiredLabRecordProtocolIds.map((protocol_id) => (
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
