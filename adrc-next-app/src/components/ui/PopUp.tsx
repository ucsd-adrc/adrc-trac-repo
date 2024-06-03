import { useState } from "react";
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
  component,
  componentParams,
}: {
  togglePopup: (show: boolean) => void;
  setLocalData: (newRow: any) => void;
  endpoint?: ValueOf<typeof ENDPOINTS>;
  defaultData?: any;
  subjectID?: number;
  component?: React.FC<any>;
  componentParams?: any;
}) {
  type RData = typeof defaultData;

  const [newRow, setNewRow] = useState<RData>({ ...defaultData, subject_id: subjectID });

  const changeHandler = (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
    const [fieldname, newVal] = parseEvent(newRow, event) as [keyof RData, RData[keyof RData]];
    if (!fieldname) {
      return;
    }

    // use spread operator to deep copy, modifying the changed field
    const newData = {
      ...newRow,
      [fieldname]: newVal,
    };
    setNewRow(newData);
  };

  const handleSave = () => {
    // Call the updateData function passed down from the parent component
    const request = new Request(`${endpoint}/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newRow),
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

    // Close the popup
    togglePopup(false);
  };
  const cancel = () => {
    // Close the popup
    togglePopup(false);
  };

  return (
    <div className="fixed left-0 top-0 z-50 flex w-full items-center justify-center overflow-y-auto">
      <div className="flex max-h-[100vh]  flex-col items-center overflow-y-auto rounded-md bg-[#DCD2B4] p-4">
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
          React.createElement(component, { changeHandler, newRow, ...componentParams })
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
