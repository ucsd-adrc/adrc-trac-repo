import { useMemo, useEffect, useState } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { getDataByID } from "@/lib/functions";
import { useComboData, useChangeHandler } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { PETPopupData, DefaultPETPopupData } from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { ValueOf } from "next/dist/shared/lib/constants";
import { toast } from "sonner";
import { parseEvent } from "@/lib/functions";

export const PETNotePopUp: React.FC<{
  defaultData?: any;
  subjectID: number;
  endpoint?: ValueOf<typeof ENDPOINTS>;
  setReloadTrigger: React.Dispatch<React.SetStateAction<number>>;
}> = ({ defaultData, subjectID, endpoint, setReloadTrigger }) => {
  type RData = typeof defaultData;
  const [rowData, setRowData] = useState<PETPopupData>(subjectID ? { ...defaultData, id: subjectID } : defaultData);
  const comboTableNames = useMemo(() => [COMBOS.yes_no_unknown], []);
  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);
  const [PETPopupData, setPETPopupData, PETChangeHandler] = useChangeHandler(
    DefaultPETPopupData,
    ENDPOINTS.subject_registry,
  );
  const [isOpen, setIsOpen] = useState(false);

  const changeHandler = (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
    const [fieldname, newVal] = parseEvent(rowData, event) as [keyof RData, RData[keyof RData]];
    if (!fieldname) {
      return;
    }

    const newData = {
      ...rowData,
      [fieldname]: newVal,
    };
    setRowData(newData);
  };

  const handleSave = () => {
    let rData = { ...rowData };

    const request = new Request(`${endpoint}/${subjectID}?queryBy=pet`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(rData),
    });

    // push changes to db using passed in endpoint's PATCH handler
    const promise = fetch(request)
      .then((res) => {
        if (!res?.ok) {
          const err = `${res?.status ?? "NO STATUS"} ${res?.statusText ?? "NO STATUS TEXT"} - failed ${request.method} request [${request.body}]`;
          console.error(err);
          throw err;
        } else {
          console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`);
          setReloadTrigger((prev) => 1 - prev);
          return `PET Notes Updated`;
        }
        return res ? res.json() : null;
      })
      .catch((err) => {
        throw err;
      });

    toast.promise(promise, {
      loading: "Loading...",
      success: (msg) => msg,
      error: (msg) => msg,
    });

    // Close the popup
    setIsOpen(false);
  };
  useEffect(() => {
    (async () => {
      const petInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_registry,
        { ...DefaultPETPopupData, id: subjectID },
        { queryBy: "pet" },
      );
      setRowData(petInfo[0]);
    })();
  }, [setRowData, subjectID]);

  const cancel = () => {
    (async () => {
      const petInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_registry,
        { ...DefaultPETPopupData, id: subjectID },
        { queryBy: "pet" },
      );
      setRowData(petInfo[0]);
    })();
    setIsOpen(false);
  };
  const labelStyle = "w-[20rem] text-sm mr-2";
  const inputStyle = "w-40 overflow-ellipsis text-sm border shadow-sm";

  return (
    <div>
      <button className="btn btn-padding text-sm" onClick={() => setIsOpen(true)}>
        PET Note
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80">
          <div className="fixed left-[50%] top-[50%] z-50 flex h-fit w-fit translate-x-[-50%] translate-y-[-50%] gap-4 bg-[#DCD2B4] p-4 shadow-lg duration-200 dark:border-slate-800 dark:bg-slate-950 sm:rounded-lg">
            <div className="flex flex-col space-y-3">
              <div className="align-center relative flex flex-row justify-center">
                <div>
                  <h2>PET Screening</h2>
                </div>
                <button
                  title="close"
                  className="l-36 absolute right-0 self-start rounded-3xl text-black"
                  onClick={cancel}
                >
                  {" "}
                  <XMarkIcon className="h-8" />{" "}
                </button>
              </div>
              <div className="flex w-fit flex-col space-y-5 overflow-y-auto rounded-md border border-black bg-[#FFF] p-4 text-sm">
                <div className="flex flex-row gap-5">
                  <FormField
                    inputType="date"
                    labelName="pet_last_updated"
                    labelPrompt="Last Updated"
                    disabled
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.pet_last_updated}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="pet_hist_rad_therapy"
                    labelPrompt="Do you have a history of radiation therapy?"
                    labelStyles={labelStyle}
                    defaultValue={rowData.pet_hist_rad_therapy}
                    inputStyles={inputStyle}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="pet_recent_pet_scan"
                    labelPrompt="Have you had any recent PET scans? Or are you participating in other studies involving PET?"
                    labelStyles={labelStyle}
                    defaultValue={rowData.pet_recent_pet_scan}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    inputStyles={inputStyle}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <FormField
                    inputType="text"
                    labelName="pet_date_last_pet"
                    labelPrompt="Date of Last PET Scan (mm/dd/yyyy) ex: (09/15/2020)"
                    labelStyles={labelStyle}
                    defaultValue={rowData.pet_date_last_pet}
                    inputStyles={inputStyle}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <FormField
                    inputType="textarea"
                    labelName="pet_notes"
                    labelPrompt="Notes"
                    labelStyles={labelStyle}
                    defaultValue={rowData.pet_notes}
                    inputStyles={inputStyle}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
              </div>
              <div className="align-center relative flex flex-row justify-center">
                <button
                  title="close"
                  className="tn btn-padding w-1/3 rounded-3xl bg-black text-white"
                  onClick={handleSave}
                >
                  SUBMIT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
