import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { LabSkinData } from "@/lib/types";

export const SkinPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: LabSkinData;
  protocolList: { [key: number]: string };
}> = ({ changeHandler, rowData, protocolList }) => {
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
            labelName="test_date"
            labelPrompt="Date"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={rowData.test_date}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="number"
            labelName="adrc_visit"
            labelPrompt="ADRC Visit"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={rowData.adrc_visit}
            onBlur={changeHandler}
            className="flex flex-1"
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
