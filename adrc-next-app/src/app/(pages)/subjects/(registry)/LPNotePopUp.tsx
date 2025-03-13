import { useMemo, useState } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";

export const LPNotePopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
}> = ({ changeHandler }) => {
  const ComboTablenames = useMemo(() => [COMBOS.yes_no_unknown], []);
  const COMBO_ENUM_MAP = useComboData(ComboTablenames);

  return (
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="head_injuries"
            labelPrompt="Have you experienced any recent head injuries (in the past few weeks), such as a fall or car accident?"
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue=""
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="med_conflcit_clot"
            labelPrompt={`Do you take any medications that interfere with blood clotting, \"blood thinners\" such as Coumadin (warfarin), Pradaxa (dabigatran) or a high dose of aspirin every day?`}
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue=""
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="disease_conflcit_clot"
            labelPrompt="Do you have a history of any diseases that interferes with blood clotting, such as hemophilia or thrombocytopenia (low platelets)?"
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue=""
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="neurological_problems"
            labelPrompt="Any new, serious neurological problems such as double vision, new headaches you've never had before or weakness, numbness, or tingling down one side of your body?"
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue=""
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="allergy_lla"
            labelPrompt="Any known allergy to lidocaine, latex or adhesives?"
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue=""
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>
        <div className="flex flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName=""
            labelPrompt="Notes"
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue=""
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>
      </div>
    </div>
  );
};
