"use client";
import DataTable from "@/components/ui/DataTable";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { SubjectData, ProtocolData, DefaultSubjReferredData, SubjReferredData, StaffData } from "@/lib/types";
import { ProtocolSubjectColumns } from "@/app/columns";
import { useTableData, useComboData, useMissingLabRecordsMap } from "@/lib/hooks";
import { getClinicianName } from "@/lib/functions";
import { useMemo, useState, useEffect } from "react";
import { ProtocolSubjectsPopUp } from "./ProtocolSubjectsPopUp";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import { Tooltip } from "react-tooltip";
import { cn } from "@/lib/utils";
import { useProtocolContext } from "@/contexts/ProtocolContext";
import { usePopupContext } from "@/contexts/PopupContext";
import { useData } from "@/contexts/DataContext";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export function ProtocolSubjects({ protocol_id, currProtocol }: { protocol_id: number; currProtocol: ProtocolData }) {
  const params = useMemo(() => ({ queryBy: "protocol" }), []);
  const [isTableLoaded, setIsTableLoaded] = useState(false);
  const tableData = useTableData<SubjReferredData>(
    protocol_id,
    ENDPOINTS.subject_referred,
    DefaultSubjReferredData,
    params,
    setIsTableLoaded,
  );

  const { protocolId, setProtocolId } = useProtocolContext();
  const { openPopup, subjectSelected } = usePopupContext();
  const { setSubjectList, subjectList, staffList } = useData();

  useEffect(() => {
    setProtocolId(protocol_id);
  }, [protocol_id, setProtocolId]);

  const subjectSearchList = useMemo(
    () =>
      subjectList.reduce(
        (acc: { [key: number]: string }, subject) => {
          const FirstName = subject.first_name || "";
          const MiddleName = subject.middle_name || "";
          const LastName = subject.last_name || "";
          const title = `${subject.first_name} ${subject.middle_name} ${subject.last_name}`.trim();
          acc[subject.id] = title;

          return acc;
        },
        { 0: "" },
      ),
    [subjectList],
  );

  const downloadName = `protocol_participants_${protocol_id}`;

  const staffSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.last_name)
        .sort((a, b) => (getClinicianName(a) < getClinicianName(b) ? -1 : 1))
        .reduce(
          (acc: { [key: number]: string }, staff) => {
            acc[staff.id] = getClinicianName(staff);
            return acc;
          },
          { 0: "" },
        ),
    [staffList],
  );

  const promotorasStaffSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_promatora)
        .sort((a, b) => (getClinicianName(a) < getClinicianName(b) ? -1 : 1))
        .reduce(
          (acc: { [key: number]: string }, staff) => {
            acc[staff.id] = getClinicianName(staff);
            return acc;
          },
          { 0: "" },
        ),
    [staffList],
  );

  console.log(staffList.filter((staff) => staff.is_promatora));

  const comboTableNames = useMemo(() => [COMBOS.referral_src, COMBOS.subject_referred_status], []);
  const ENUM_COMBOS = useComboData(comboTableNames);

  const [SubjectAssignedData, setSubjectAssignedData] = useState<SubjReferredData>();

  const missingLabRecordsMap = useMissingLabRecordsMap(protocol_id);
  type LabTypes = keyof typeof missingLabRecordsMap;

  useEffect(() => {
    setSubjectAssignedData({
      ...DefaultSubjReferredData,
      title: currProtocol.title,
    });
  }, [setSubjectAssignedData, protocol_id]);

  let last_non_empty_index: number | null = null;

  (Object.keys(missingLabRecordsMap) as LabTypes[]).forEach((labType, index) => {
    if (missingLabRecordsMap[labType].length > 0) {
      last_non_empty_index = index;
    }
  });

  const popupParams: {
    togglePopup?: (show: boolean) => void;
    subjectDropdown: { [key: number]: string };
    protocolID: number;
    staffList: { [key: number]: string };
    promotorasStaffList: { [Key: number]: string };
    params: { queryBy: string };
  } = {
    subjectDropdown: subjectSearchList,
    protocolID: protocol_id,
    staffList: staffSearchList,
    promotorasStaffList: promotorasStaffSearchList,
    params: params,
  };

  const exportToCSV = () => {
    const csvData = tableData.map((row) =>
      Object.values(row)
        .map((value) => (typeof value === "string" ? `"${value.replace(/"/g, '""')}"` : value))
        .join(","),
    );
    const csvContent = [
      Object.keys(tableData[0] || {}).join(","), // Header row
      ...csvData,
    ].join("\n");

    const blob = new Blob([decodeURIComponent(csvContent)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `protocol_participants_${protocol_id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return isTableLoaded ? (
    <section className="" id="subjectAssignTable">
      <div className="m-5 space-y-3">
        <div id="protoSubjectsHeader" className="flex">
          {last_non_empty_index !== null && (
            <div className="flex items-center rounded-md border border-red-500 bg-gray-100 text-red-500">
              <ExclamationTriangleIcon className="h-7 px-2 " />
              {(Object.keys(missingLabRecordsMap) as LabTypes[]).map((labType, index) => (
                <div
                  className={cn(
                    `${labType}-tooltip`,
                    "flex h-full items-center border-l border-red-500 px-2 text-sm first:border-0 last:rounded-r-md hover:bg-red-200",
                    !missingLabRecordsMap[labType].length && "hidden",
                  )}
                  key={labType}
                >
                  {labType.toUpperCase()}
                  <Tooltip className="z-10 py-2" anchorSelect={`.${labType}-tooltip`} place="right">
                    {labType.toUpperCase()} records <b>MISSING</b> and <b>REQUIRED</b> for the following subjects:
                    <ul className="list-disc pl-8">
                      {missingLabRecordsMap[labType].map((subject_id) => (
                        <li key={subject_id}>{subjectSearchList[subject_id]}</li>
                      ))}
                    </ul>
                  </Tooltip>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div>
        <DataTable<SubjReferredData>
          editable
          columns={ProtocolSubjectColumns({ subjectSearchList, ...ENUM_COMBOS })}
          initialData={tableData}
          defaultData={SubjectAssignedData}
          endpoint={ENDPOINTS.subject_referred}
          protocolID={protocol_id}
          componentParams={{
            ...popupParams,
            subjectList: subjectList,
          }}
          component={ProtocolSubjectsPopUp}
          usePopup={true}
          customAddHoverText="add subject"
          redirectTo={!subjectSelected ? `/protocols?page=finalize-participant` : undefined}
          customTableHeaderStyle="py-1"
        />
      </div>

      <div>
        <div className="flex justify-start">
          <button className="btn btn-padding self-end" onClick={exportToCSV}>
            Export to CSV
          </button>
        </div>
      </div>
    </section>
  ) : (
    <LoadingSpinner />
  );
}
