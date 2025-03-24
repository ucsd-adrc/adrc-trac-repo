import { useMemo, useEffect } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData, useChangeHandler } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { DefaultLPPopupData, LPPopupData } from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";

export const LPNotePopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  subjectID: number;
}> = ({ changeHandler, subjectID }) => {
  const [LPPopupData, setLPPopupData, LPChangeHandler] = useChangeHandler(
    DefaultLPPopupData,
    ENDPOINTS.subject_registry,
  );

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
      console.log(subjectID);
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
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex flex-col gap-3 rounded border border-black bg-white p-4">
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
            labelName="LP_notes"
            labelPrompt="Notes"
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue={LPPopupData.LP_notes}
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={formFieldChangeHandler}
          />
        </div>
      </div>
    </div>
  );
};
