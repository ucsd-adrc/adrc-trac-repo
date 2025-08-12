"use client";
import React, { useState, useEffect, Dispatch, useMemo } from "react";
import DataTable from "@/components/ui/DataTable";
import { PopupWindow } from "./PopupWindow"; // Assuming PopupWindow is in the same directory
import { CognitiveColumns } from "@/app/columns";
import { ENDPOINTS } from "@/app/constants";
import { DefaultCognitiveData, CognitiveData } from "@/lib/types";
import { useTableData } from "@/lib/hooks";
import { Switch } from "@/components/ui/switch";
import { useData } from "@/contexts/DataContext";
import { getRefClinicianIdName } from "@/lib/functions";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export function Cognitive({ subject_id }: { subject_id: number }) {
  const [isTableLoaded, setIsTableLoaded] = useState(false);
  const [toggleAdrcFilter, setToggleAdrcFilter] = useState(false);
  const data = useTableData<CognitiveData>(
    subject_id,
    ENDPOINTS.score_bbl,
    DefaultCognitiveData,
    undefined,
    setIsTableLoaded,
    toggleAdrcFilter,
  );
  const { staffList, protocolList } = useData();

  const clinicianIdSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_active)
        .map(getRefClinicianIdName)
        .sort((a, b) => (a.name >= b.name ? 1 : -1))
        .reduce(
          (acc: { [key: number]: string }, clinician) => {
            acc[clinician.id] = clinician.name;
            return acc;
          },
          { 0: "" },
        ),
    [staffList],
  );

  const protocolTitleSearchList = useMemo(
    () =>
      protocolList.reduce(
        (acc: { [key: number]: string }, protocol) => {
          acc[protocol.id] = protocol.title;
          return acc;
        },
        { 0: "" },
      ),
    [protocolList],
  );

  const popupParams: {
    clinicianDropdown: { [key: number]: string };
    protocolDropdown: { [key: number]: string };
    subjectID: number;
  } = { clinicianDropdown: clinicianIdSearchList, protocolDropdown: protocolTitleSearchList, subjectID: subject_id };

  return isTableLoaded ? (
    <div className="space-y-5 p-20">
      <div className="flex justify-center">
        <h1>Cognitive Scores Summary</h1>
      </div>
      <div className="flex flex-col md:flex-row">
        <DataTable<CognitiveData>
          initialData={toggleAdrcFilter ? data.filter(({ yr_in_study }) => yr_in_study != null) : data}
          columns={CognitiveColumns({})}
          endpoint={ENDPOINTS.score_bbl}
          editable={true}
          defaultData={DefaultCognitiveData}
          subjectID={subject_id}
          component={PopupWindow}
          componentParams={popupParams}
          usePopup={true}
          readonlyRowDeterminer={({ yr_in_study }) => (yr_in_study ?? 0) > 0}
        />
      </div>
      <div className="flex justify-center">
        <div className="flex space-x-4">
          <AdrcToggle toggleState={toggleAdrcFilter} setToggleState={setToggleAdrcFilter} />
        </div>
      </div>
    </div>
  ) : (
    <LoadingSpinner />
  );
}

function AdrcToggle({ toggleState, setToggleState }: { toggleState: boolean; setToggleState: Dispatch<boolean> }) {
  return (
    <div className="flex items-center space-x-2">
      <Switch
        checked={toggleState}
        onCheckedChange={setToggleState}
        className="!bg-black data-[state=checked]:!bg-blue-400"
      />
      <span>Toggle to hide non-ADRC</span>
    </div>
  );
}
