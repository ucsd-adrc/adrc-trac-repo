import { useMemo } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";

export const PETNotePopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
}> = ({ changeHandler }) => {
  const ComboTablenames = useMemo(
    () => [COMBOS.contact_relationship, COMBOS.yes_no, COMBOS.yes_no_unknown, COMBOS.salutation],
    [],
  );

  const COMBO_ENUM_MAP = useComboData(ComboTablenames, true);
  return (
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="hist_rad_therapy"
            labelPrompt="Do you have a history of radiation therapy?"
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue=""
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="recent_pet_scan"
            labelPrompt="Have you had any recent PET scans? Or are you participating in other studies involving PET?"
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
            inputType="text"
            labelName="date_last_pet"
            labelPrompt="Date of Last PET Scan (mm/dd/yyyy) ex: (09/15/2020)"
            labelStyles="w-[20rem] text-sm mr-2"
            defaultValue=""
            inputStyles="w-40 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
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
