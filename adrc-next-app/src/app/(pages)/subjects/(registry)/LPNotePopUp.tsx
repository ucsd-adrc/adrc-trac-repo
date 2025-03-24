import { useMemo, useEffect, useState } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData, useChangeHandler } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { DefaultLPPopupData, LPPopupData } from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { XMarkIcon } from "@heroicons/react/24/solid";

export const LPNotePopUp: React.FC<{
  subjectID: number;
}> = ({ subjectID }) => {
  const [LPPopupData, setLPPopupData, LPChangeHandler] = useChangeHandler(
    DefaultLPPopupData,
    ENDPOINTS.subject_registry,
  );
  const [isOpen, setIsOpen] = useState(false);

  const formFieldChangeHandler = (
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent | React.MouseEvent,
  ) => {
    let params = {
      subjectID: subjectID,
      queryBy: "lp",
    };
    LPChangeHandler(event, params);
  };

  useEffect(() => {
    (async () => {
      const lpInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_registry,
        { ...DefaultLPPopupData, id: subjectID },
        { queryBy: "lp" },
      );
      console.log("lpInfo", lpInfo);
      setLPPopupData(lpInfo[0]);
    })();
  }, [setLPPopupData, subjectID]);

  const comboTableNames = useMemo(
    () => [COMBOS.subject_referred_status, COMBOS.yes_no_unknown, COMBOS.agree_outside_contact],
    [],
  );

  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);

  return (
    <div>
      <button className="btn btn-padding text-sm" onClick={() => setIsOpen(true)}>
        LP Note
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
                  <h2>LP Screening</h2>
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
                    labelName="lp_head_injuries"
                    labelPrompt="Have you experienced any recent head injuries (in the past few weeks), such as a fall or car accident?"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={LPPopupData.lp_head_injuries}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_med_conflcit_clot"
                    labelPrompt={`Do you take any medications that interfere with blood clotting, \"blood thinners\" such as Coumadin (warfarin), Pradaxa (dabigatran) or a high dose of aspirin every day?`}
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={LPPopupData.lp_med_conflcit_clot}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_disease_conflcit_clot"
                    labelPrompt="Do you have a history of any diseases that interferes with blood clotting, such as hemophilia or thrombocytopenia (low platelets)?"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={LPPopupData.lp_disease_conflcit_clot}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_neurological_problems"
                    labelPrompt="Any new, serious neurological problems such as double vision, new headaches you've never had before or weakness, numbness, or tingling down one side of your body?"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={LPPopupData.lp_neurological_problems}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_allergy_lla"
                    labelPrompt="Any known allergy to lidocaine, latex or adhesives?"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={LPPopupData.lp_allergy_lla}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
                    className="flex flex-1"
                    onChange={formFieldChangeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <FormField
                    inputType="textarea"
                    labelName="lp_notes"
                    labelPrompt="Notes"
                    labelStyles="w-[20rem] text-sm mr-2"
                    defaultValue={LPPopupData.lp_notes}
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
