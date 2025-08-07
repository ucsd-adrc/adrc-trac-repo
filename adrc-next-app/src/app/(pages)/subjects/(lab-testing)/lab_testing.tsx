"use client";
import React, { ReactNode } from "react";
import { useMemo, useState } from "react";
import { MRIPopUp } from "./MRIPopUp";
import { LPPopUp } from "./LPPopUp";
import { PETPopUp } from "./PETPopUp";
import { PWVPopUp } from "./PWVPopUp";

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
  LabSkinData,
  DefaultLabSkinData,
} from "@/lib/types";
import { getRefClinicianName } from "@/lib/functions";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { useTableData, useComboData, useMissingLabRecordsMap } from "@/lib/hooks";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { Tooltip } from "react-tooltip";
import { cn } from "@/lib/utils";
import { useData } from "@/contexts/DataContext";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { SkinPopUp } from "./SkinPopUp";

export function Lab_Testing({ subject_id }: { subject_id: number }) {
  const [mriReady, setMriReady] = useState(false);
  const [lpReady, setLpReady] = useState(false);
  const [petReady, setPETReady] = useState(false);
  const [pwvReady, setPwvReady] = useState(false);
  const [skinRead, setSkinReady] = useState(false);
  const mriTableData = useTableData<LabMriData>(
    subject_id,
    ENDPOINTS.subject_lab_mri,
    DefaultLabMriData,
    undefined,
    setMriReady,
  );
  const lpTableData = useTableData<LabLpData>(
    subject_id,
    ENDPOINTS.subject_lab_lp,
    DefaultLabLpData,
    undefined,
    setLpReady,
  );
  const petTableData = useTableData<LabPetData>(
    subject_id,
    ENDPOINTS.subject_lab_pet,
    DefaultLabPetData,
    undefined,
    setPETReady,
  );
  const pwvTableData = useTableData<LabPwvData>(
    subject_id,
    ENDPOINTS.subject_lab_pwv,
    DefaultLabPwvData,
    undefined,
    setPwvReady,
  );
  const skinTableData = useTableData<LabSkinData>(
    subject_id,
    ENDPOINTS.subject_lab_skin,
    DefaultLabSkinData,
    undefined,
    setSkinReady,
  );

  const missingLabRecordsMap = useMissingLabRecordsMap(subject_id);

  const { staffList, protocolList } = useData();

  // get protocol list
  // const protocolSearchList = useMemo(
  //   () =>
  //     protocolList
  //       .filter((protocol) => protocol.title)
  //       .sort((a, b) => (a.title < b.title ? -1 : 1))
  //       .reduce(
  //         (acc: { [key: number]: string }, protocol) => {
  //           acc[protocol.id] = protocol.title;
  //           return acc;
  //         },
  //         { 0: "" },
  //       ),
  //   [protocolList],
  // );
  const protocolSearchList = useMemo(() => {
    const map = new Map<number, string>();
    map.set(0, "");
    for (const protocol of protocolList) {
      map.set(protocol.id, protocol.title);
    }
    console.log(map);
    return map;
  }, [protocolList]);

  const clinicianSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_active)
        .map(getRefClinicianName)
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

  const popupParams: {
    togglePopup?: (show: boolean) => void;
    setLocalData?: (rowData: LabMriData) => void;
    protocolList: Map<number, string>;
    clinicianList: { [key: number]: string };
    subjectID: number;
  } = { protocolList: protocolSearchList, clinicianList: clinicianSearchList, subjectID: subject_id };

  const ENUM_COMBOS = useComboData(comboTableNames);

  return mriReady && lpReady && petReady && pwvReady ? (
    <div className="space-y-10 p-4">
      <TableWrapper
        procedureType="MRI"
        missingLabRecordProtocolsList={missingLabRecordsMap.mri}
        protocolSearchList={protocolSearchList}
      >
        <DataTable<LabMriData>
          initialData={mriTableData}
          endpoint={ENDPOINTS.subject_lab_mri}
          columns={LabMriColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
          })}
          subjectID={subject_id}
          defaultData={DefaultLabMriData}
          editable={true}
          component={MRIPopUp}
          componentParams={popupParams}
          customAddHoverText="add protocol"
        />
      </TableWrapper>

      <TableWrapper
        procedureType="LP"
        missingLabRecordProtocolsList={missingLabRecordsMap.lumbar_puncture}
        protocolSearchList={protocolSearchList}
      >
        <DataTable<LabLpData>
          initialData={lpTableData}
          endpoint={ENDPOINTS.subject_lab_lp}
          columns={LabLpColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
            clinician_list: clinicianSearchList,
          })}
          subjectID={subject_id}
          defaultData={DefaultLabLpData}
          editable={true}
          component={LPPopUp}
          componentParams={popupParams}
          customAddHoverText="add protocol"
        />
      </TableWrapper>

      <TableWrapper
        procedureType="PET"
        missingLabRecordProtocolsList={missingLabRecordsMap.pet_amyloid}
        missingLabRecordProtocolsList2={missingLabRecordsMap.pet_tau}
        protocolSearchList={protocolSearchList}
      >
        <DataTable<LabPetData>
          initialData={petTableData}
          endpoint={ENDPOINTS.subject_lab_pet}
          columns={LabPetColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
          })}
          subjectID={subject_id}
          defaultData={DefaultLabPetData}
          editable={true}
          component={PETPopUp}
          componentParams={popupParams}
          customAddHoverText="add protocol"
          hasRequiredFields={true}
        />
      </TableWrapper>

      <TableWrapper
        procedureType="PWV"
        missingLabRecordProtocolsList={missingLabRecordsMap.pwv}
        protocolSearchList={protocolSearchList}
      >
        <DataTable<LabPwvData>
          initialData={pwvTableData}
          endpoint={ENDPOINTS.subject_lab_pwv}
          columns={LabPulseColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
          })}
          subjectID={subject_id}
          defaultData={DefaultLabPwvData}
          editable={true}
          component={PWVPopUp}
          componentParams={popupParams}
          customAddHoverText="add protocol"
        />
      </TableWrapper>
      <TableWrapper
        procedureType="Skin Sample"
        missingLabRecordProtocolsList={missingLabRecordsMap.skin}
        protocolSearchList={protocolSearchList}
      >
        <DataTable<LabPwvData>
          initialData={skinTableData}
          endpoint={ENDPOINTS.subject_lab_skin}
          columns={LabPulseColumns({
            ...ENUM_COMBOS,
            protocol_list: protocolSearchList,
          })}
          subjectID={subject_id}
          defaultData={DefaultLabSkinData}
          editable={true}
          component={SkinPopUp}
          componentParams={popupParams}
          customAddHoverText="add protocol"
        />
      </TableWrapper>
    </div>
  ) : (
    <LoadingSpinner />
  );
}

function TableWrapper({
  procedureType,
  missingLabRecordProtocolsList,
  missingLabRecordProtocolsList2,
  protocolSearchList,
  children: table,
}: {
  procedureType: "MRI" | "PWV" | "LP" | "PET" | "Skin Sample";
  missingLabRecordProtocolsList: number[];
  missingLabRecordProtocolsList2?: number[];
  protocolSearchList: Map<number, string>;
  children: ReactNode;
}) {
  const tooltipName = `${procedureType.toLowerCase()}-tooltip`;

  return (
    <div>
      <h1 className="mb-4 flex justify-between font-bold">
        {procedureType} Summary
        <ExclamationTriangleIcon
          className={cn(
            `${tooltipName} h-8 rounded-md border border-red-500 px-5 text-red-500`,
            missingLabRecordProtocolsList.length ? "bg-gray-100 hover:bg-red-200" : "hidden",
          )}
        />
      </h1>
      <Tooltip className="z-10" anchorSelect={`.${tooltipName}`} place="left">
        {procedureType === "PET" ? (
          <>
            Subject marked enrolled/completed in the following protocols that require {procedureType} (tau) records:
            <ul className="list-disc pl-8">
              {missingLabRecordProtocolsList.map((protocol_id) => (
                <li key={protocol_id}>{protocolSearchList.get(protocol_id)}</li>
              ))}
            </ul>
            Subject marked enrolled/completed in the following protocols that require {procedureType} (amyloid) records:
            <ul className="list-disc pl-8">
              {missingLabRecordProtocolsList2?.map((protocol_id) => (
                <li key={protocol_id}>{protocolSearchList.get(protocol_id)}</li>
              ))}
            </ul>
          </>
        ) : (
          <>
            Subject marked enrolled/completed in the following protocols that require {procedureType} records:
            <ul className="list-disc pl-8">
              {missingLabRecordProtocolsList.map((protocol_id) => (
                <li key={protocol_id}>{protocolSearchList.get(protocol_id)}</li>
              ))}
            </ul>
          </>
        )}
      </Tooltip>
      <div className="flex rounded-md border border-black shadow-md">{table}</div>
    </div>
  );
}
