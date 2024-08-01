import { useMemo } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { MedRecordData } from "@/lib/types";

export const RecruitmentPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: MedRecordData;
  protocolList: { [key: number]: string };
}> = ({ changeHandler, rowData, protocolList }) => {
  const comboTableNames = useMemo(
    () => [COMBOS.scanner_availability, COMBOS.scanner_type, COMBOS.scanner_location, COMBOS.yes_no],
    [],
  );
  const ENUM_COMBOS = useComboData(comboTableNames, true);

  return (
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex flex-row gap-5">
          <FormField
            inputType="text"
            labelName="clinicianName"
            labelPrompt="Name"
            labelStyles="w-[13rem] text-sm"
            // defaultValue={rowData.}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="text"
            labelName="organization"
            labelPrompt="Organization"
            labelStyles="w-[13rem] text-sm"
            // defaultValue={rowData.scan_available}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="text"
            labelName="department"
            labelPrompt="Department"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            // defaultValue={rowData.scanned_date}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="text"
            labelName="tel_primary"
            labelPrompt="Telephone"
            labelStyles="w-[13rem] text-sm"
            // defaultValue={rowData.combo_scanner_type}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="text"
            labelName="fax_primary"
            labelPrompt="Fax"
            labelStyles="w-[13rem] text-sm"
            // defaultValue={rowData.combo_scanner_location}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="request_date"
            labelPrompt="Request Date"
            labelStyles="w-[13rem] text-sm"
            // defaultValue={rowData.vmri_analyzed}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="response_date"
            labelPrompt="Response Date"
            labelStyles="w-[13rem] text-sm"
            // defaultValue={rowData.vmri_analyzed}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="text"
            labelName="request_note"
            labelPrompt="Request Note"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            // defaultValue={rowData.notes}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>
      </div>
    </div>
  );
};
