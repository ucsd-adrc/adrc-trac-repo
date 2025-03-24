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

export const PETNotePopUp: React.FC<{
  subjectID: number;
}> = ({ subjectID }) => {
  const [PETPopupData, setPETPopupData, PETChangeHandler] = useChangeHandler(
    DefaultPETPopupData,
    ENDPOINTS.subject_registry,
  );
  const [isOpen, setIsOpen] = useState(false);

  const formFieldChangeHandler = (
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent | React.MouseEvent,
  ) => {
    let params = {
      subjectID: subjectID,
      queryBy: "pet",
    };
    PETChangeHandler(event, params);
  };

  useEffect(() => {
    (async () => {
      const petInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_registry,
        { ...DefaultPETPopupData, id: subjectID },
        { queryBy: "pet" },
      );
      setPETPopupData(petInfo[0]);
    })();
  }, [setPETPopupData, subjectID]);
  const comboTableNames = useMemo(
    () => [COMBOS.subject_referred_status, COMBOS.yes_no_unknown, COMBOS.agree_outside_contact],
    [],
  );

  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);
  return (
    <div>
      <button className="btn btn-padding text-sm" onClick={() => setIsOpen(true)}>
        PET Note
      </button>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80"
          onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
        >
          <div className="fixed left-[50%] top-[50%] z-50 flex h-fit w-fit translate-x-[-50%] translate-y-[-50%] gap-4 bg-[#DCD2B4] p-4 shadow-lg duration-200 dark:border-slate-800 dark:bg-slate-950 sm:rounded-lg">
            <div className="flex flex-col space-y-3">
              <div className="align-center relative flex flex-row justify-center">
                <div>
                  <h2>PET Screening</h2>
                </div>
                <button
                  title="close"
                  className="l-36 absolute right-0 self-start rounded-3xl text-black"
                  onClick={() => {
                    setIsOpen(false);
                  }}
                >
                  {" "}
                  <XMarkIcon className="h-8" />{" "}
                </button>
              </div>
              <div className="flex w-fit flex-col items-center space-y-5 overflow-y-auto rounded-md border border-black bg-[#FFF] p-4 text-sm">
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="pet_hist_rad_therapy"
                    labelPrompt="Do you have a history of radiation therapy?"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={PETPopupData.pet_hist_rad_therapy}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="pet_recent_pet_scan"
                    labelPrompt="Have you had any recent PET scans? Or are you participating in other studies involving PET?"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={PETPopupData.pet_recent_pet_scan}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <FormField
                    inputType="text"
                    labelName="pet_date_last_pet"
                    labelPrompt="Date of Last PET Scan (mm/dd/yyyy) ex: (09/15/2020)"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={PETPopupData.pet_date_last_pet}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <FormField
                    inputType="textarea"
                    labelName="pet_notes"
                    labelPrompt="Notes"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={PETPopupData.pet_notes}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
