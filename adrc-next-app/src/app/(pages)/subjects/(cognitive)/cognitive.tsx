"use client";
import React, { useState, useEffect, Dispatch } from "react";
import DataTable from "@/components/ui/DataTable";
import { PopupWindow } from "./PopupWindow"; // Assuming PopupWindow is in the same directory
import { CognitiveColumns } from "./cog-column/columns";
import { Popup } from "./Popup";
import { getDataByID } from "@/lib/functions";
import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { DefaultCognitiveData, CognitiveData } from "@/lib/types";
import { Switch } from "@/components/ui/switch";

export function Cognitive({ subject_id }: { subject_id: number }) {
  const [showPopup_display, setShowPopup_display] = useState(false);
  const [data, setData] = useState<CognitiveData[]>([]);
  const [ardcVisitNumber, setArdcVisitNumber] = useState<number>(0);
  const [PopupIndex, setPopupIndex] = useState<number>(0);
  const [toggleAdrcFilter, setToggleAdrcFilter] = useState(false);

  const togglePopup_display = () => {
    setShowPopup_display(!showPopup_display);
  };

  const toggle_Index = (index: number) => {
    setPopupIndex(index);
  };

  useEffect(() => {
    (async () => {
      const cognitiveList = await getDataByID<CognitiveData>(subject_id, ENDPOINTS.score_bbl, DefaultCognitiveData, {
        queryBy: "subject",
      });

      if (JSON.stringify(cognitiveList) === JSON.stringify([DefaultCognitiveData])) {
        setData([]);
        return;
      }

      // convert from JSON results --> table data
      const table_data: CognitiveData[] = cognitiveList.map((cognitiveEntry) => ({
        ...cognitiveEntry,
        link: `${MAIN_PAGES.Subjects}?id=${cognitiveEntry.subject_id}`,
        del: "",
      }));

      setData(table_data);
    })();
  }, [subject_id]);

  const updateData = (
    dataArray: { labelName: string; value: any }[],
    visitDate: string,
    source: string,
    edit: boolean,
    sizeArray: number,
    setAdrc: boolean,
    comment: string,
  ) => {
    setData((prevData) => {
      const updatedData = [...prevData];

      dataArray.forEach(({ labelName, value }) => {
        const newArdcVisitNumber = setAdrc ? ardcVisitNumber + 1 : "";

        if (edit) {
          // case if entry was edited
          const oldArdcVisitNumber = updatedData[sizeArray].yr_in_study;

          (updatedData[sizeArray] as any)[labelName] = value;
          updatedData[sizeArray].visit_date = visitDate;
          updatedData[sizeArray].source_protocol = source;
          updatedData[sizeArray].cog_comment = comment;

          if (oldArdcVisitNumber !== "" && newArdcVisitNumber === "") {
            // A row was changed to be empty, so decrease ardc_visit_number for affected rows
            setArdcVisitNumber((prev) => Math.max(0, prev - 1));
            for (let index = 0; index < updatedData.length; index++) {
              const row = updatedData[index];
              if (
                index < sizeArray &&
                row.yr_in_study !== "" &&
                parseInt(row.yr_in_study, 10) > parseInt(oldArdcVisitNumber, 10)
              ) {
                row.yr_in_study = (parseInt(row.yr_in_study, 10) - 1).toString();
              }
            }
          }
          updatedData[sizeArray].yr_in_study = newArdcVisitNumber.toString();
        } else {
          // case if entry was not edited
          const index = updatedData.findIndex((item) => item.visit_date === visitDate); // try to find existing entry using visit date
          if (index !== -1) {
            // if found
            if ((updatedData[index] as any)[labelName] === "") {
              (updatedData[index] as any)[labelName] = value;
            }
            updatedData[index].visit_date = visitDate;
            updatedData[index].source_protocol = source;
            updatedData[index].cog_comment = comment;
          } else {
            // entry not found, create new row
            const newRow: CognitiveData = {
              id: labelName === "id" ? value : 0,
              subject_id: subject_id,
              yr_in_study: newArdcVisitNumber.toString(),
              mmse_date: labelName === "mmse_date" ? value : "",
              mmse: labelName === "mmse" ? value : "",
              moca_date: labelName === "moca_date" ? value : "",
              moca: labelName === "moca" ? value : "",
              drs_date: labelName === "drs_date" ? value : "",
              drs: labelName === "drs" ? value : "",
              dx_date: labelName === "dx_date" ? value : "",
              dx: labelName === "dx" ? value : "",
              cdr_date: labelName === "cdr_date" ? value : "",
              cdr_glob: labelName === "cdr" ? value : "",
              neuro_date: labelName === "neuro_date" ? value : "",
              neuro_dx: labelName === "neuro_dx" ? value : "",
              visit_date: visitDate,
              lm_date: labelName === "lm_date" ? value : "",
              lm_immediate_recall: labelName === "lm_immediate_recall" ? value : "",
              lm_delayed_recall: labelName === "lm_delayed_recall" ? value : "",
              cs_date: labelName === "cs_date" ? value : "",
              cs_immediate_recall: labelName === "cs_immediate_recall" ? value : "",
              cs_delayed_recall: labelName === "cs_delayed_recall" ? value : "",
              source_protocol: source,
              subjective_complaint_date: labelName === "subjective_complaint_date" ? value : "",
              subjective_complaint: labelName === "subjective_complaint" ? value : "",
              cog_comment: comment,
              moca_mis: labelName === "moca_mis" ? value : "",
              t_moca: labelName === "t_moca" ? value : "",
            };

            setArdcVisitNumber((prev) => prev + 1);
            updatedData.push(newRow);
          }
        }
      });

      return updatedData;
    });
  };

  const handleClick = (index: number) => {
    togglePopup_display();
    toggle_Index(index);
  };
  const generateEditButtons = () => {
    return data.map((row, index) => (
      <button key={index} className="mb-1 bg-black px-2 py-1 text-sm text-white" onClick={() => handleClick(index)}>
        Edit
      </button>
    ));
  };

  return (
    <div className="space-y-5 p-20">
      <div className="flex justify-center">
        <h1>Cognitive Scores Summary</h1>
      </div>
      <div className="flex flex-col md:flex-row ">
        <DataTable<CognitiveData>
          initialData={toggleAdrcFilter ? data.filter(({ yr_in_study }) => yr_in_study) : data}
          columns={CognitiveColumns({})}
          endpoint={ENDPOINTS.score_bbl}
          editable={true}
          defaultData={DefaultCognitiveData}
          subjectID={subject_id}
          component={PopupWindow}
          readonlyRowDeterminer={({ yr_in_study }) => Number(yr_in_study) > 0}
        />

        <div className="ml-2 mt-16 flex flex-col items-end">{generateEditButtons()}</div>
      </div>
      <div className="flex justify-center">
        <div className="flex space-x-4">
          <AdrcToggle toggleState={toggleAdrcFilter} setToggleState={setToggleAdrcFilter} />
          {showPopup_display && (
            <Popup
              rowData={data[PopupIndex]}
              togglePopup_display={togglePopup_display}
              updateData={updateData}
              PopupIndex={PopupIndex}
            />
          )}
        </div>
      </div>
    </div>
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
