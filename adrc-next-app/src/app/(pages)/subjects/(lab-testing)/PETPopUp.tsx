import { useMemo } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { LabPetData } from "@/lib/types";

export const PETPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: LabPetData;
  protocolList: { [key: number]: string };
  setIsValid: (valid: boolean) => void;
}> = ({ changeHandler, rowData, protocolList, setIsValid }) => {
  const comboTableNames = useMemo(() => [COMBOS.pet_image_type, COMBOS.scanner_availability, COMBOS.yes_no], []);
  const ENUM_COMBOS = useComboData(comboTableNames, true);

  return (
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="protocol_id"
            labelPrompt="Protocol"
            labelStyles="w-[13rem] text-sm"
            datalist={protocolList}
            defaultValue={rowData.protocol_id}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="scanned_date"
            labelPrompt="Scan Date"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={rowData.scanned_date}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="combo_pet_image_type"
            labelPrompt="Scan Type"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_pet_image_type}
            defaultValue={rowData.combo_pet_image_type}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={(e) => {
              changeHandler(e);
              setIsValid(true);
            }}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="combo_scan_available"
            labelPrompt="Scan Available"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_scanner_availability}
            defaultValue={rowData.combo_scan_available}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="combo_scan_analyzed"
            labelPrompt="Analyzed"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_yes_no}
            defaultValue={rowData.combo_scan_analyzed}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="text"
            labelName="notes"
            labelPrompt="Notes"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={rowData.notes}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>
      </div>
    </div>
  );
};
