import { useEffect, useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { ValueOf } from "next/dist/shared/lib/constants";
import { ENDPOINTS } from "@/app/constants";
import { parseEvent } from "@/lib/functions";
import React from "react";

export function PopUp({
  togglePopup,
  setLocalData,
  endpoint,
  defaultData,
  subjectID = 0,
  scoreID,
  component,
  componentParams,
  toggleEdit,
}: {
  togglePopup: (show: boolean) => void;
  setLocalData: (newRow: any) => void;
  endpoint?: ValueOf<typeof ENDPOINTS>;
  defaultData?: any;
  subjectID?: number;
  scoreID?: number;
  component?: React.FC<any>;
  componentParams?: any;
  toggleEdit?: (rowId: string) => void;
}) {
  type RData = typeof defaultData;

  const [newRow, setNewRow] = useState<RData>({ ...defaultData, subject_id: subjectID });

  useEffect(() => {

    const request = new Request(`${endpoint}/${subjectID}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (scoreID && !defaultData.score) {
      const request = new Request(`${endpoint}/${subjectID}?queryBy=subject`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      fetch(request)
        .catch((err) => console.error(err))
        .then((res) => {
          if (!res?.ok) {
            console.error(
              `${res?.status ?? "NO STATUS"} ${res?.statusText ?? "NO STATUS TEXT"} - failed ${request.method} request [${request.body}]`,
            );
          } else {
            console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`);
          }
          return res ? res.json() : null;
        })
        .then((res_data) => {
          const matchedScore = res_data.data.find((score: any) => score.id === scoreID);
          if (matchedScore) {
            // Update newRow with matched score
            setNewRow({ ...matchedScore, subject_id: subjectID });
          }
        });
    }
  }, [endpoint, subjectID, scoreID]);

  const changeHandler = (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
    const [fieldname, newVal] = parseEvent(newRow, event) as [keyof RData, RData[keyof RData]];
    if (!fieldname) {
      return;
    }

    const newData = {
      ...newRow,
      [fieldname]: newVal,
    };
    setNewRow(newData);
  };

  const handleSave = () => {
    // Call the updateData function passed down from the parent component
    const request = new Request(`${endpoint}/${scoreID && scoreID !== 0 ? scoreID : ""}`, {
      method: scoreID ? "PATCH" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body:
        scoreID && scoreID !== 0
          ? JSON.stringify(Object.fromEntries(Object.entries(newRow).filter(([key]) => key !== "id")))
          : JSON.stringify(newRow),
    });

    // push changes to db using passed in endpoint's PATCH handler
    fetch(request)
      .catch((err) => console.error(err))
      .then((res) => {
        if (!res?.ok) {
          console.error(
            `${res?.status ?? "NO STATUS"} ${res?.statusText ?? "NO STATUS TEXT"} - failed ${request.method} request [${request.body}]`,
          );
        } else {
          console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`);
        }
        return res ? res.json() : null;
      })
      .then((res_data) => {
        if (res_data) {
          if ("data" in res_data) {
            setLocalData({ ...newRow, ...res_data.data });
          } else if ("id" in res_data) {
            setLocalData({ ...newRow, id: res_data.id });
          }
        } else {
          setLocalData(newRow);
        }
      });

    if (toggleEdit !== undefined && scoreID) {
      toggleEdit(scoreID.toString());
    }
    // Close the popup
    togglePopup(false);
  };
  const cancel = () => {
    if (toggleEdit !== undefined && scoreID) {
      toggleEdit(scoreID.toString());
    }
    // Close the popup
    togglePopup(false);
  };

  return (
    <div className="fixed left-0 top-0 z-50 flex h-full w-full items-center justify-center backdrop-brightness-50">
      <div className="flex max-h-screen flex-col items-center overflow-y-auto rounded-md bg-[#DCD2B4] p-4">
        <div className="flex flex-row">
          <div className="ml-36 mr-28 py-3 text-lg font-bold">Enter data for visit and push SUBMIT </div>
          <button title="close" className="l-36 self-start rounded-3xl text-black" onClick={cancel}>
            <XMarkIcon className="h-8" />
          </button>
        </div>

        {component == null ? (
          <div>
            <h4> *Customized Component Here* </h4>
          </div>
        ) : (
          React.createElement(component, { changeHandler, newRow, scoreID, ...componentParams })
        )}

        <div className="py-3 text-sm">NOTE: Data will automatically be added into row by date</div>
        <button
          title="close"
          className="tn btn-padding h-1/6 w-1/3 rounded-3xl bg-black text-white"
          onClick={handleSave}
        >
          SUBMIT
        </button>
      </div>
    </div>
  );
}
