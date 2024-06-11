import { useMemo } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { MedRecordData } from "@/lib/types";

export const RecruitmentPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  newRow: MedRecordData;
  protocolList: { [key: number]: string };
}> = ({ changeHandler, newRow, protocolList }) => {
  const comboTableNames = useMemo(
    () => [COMBOS.scanner_availability, COMBOS.scanner_type, COMBOS.scanner_location, COMBOS.yes_no],
    [],
  );
  const ENUM_COMBOS = useComboData(comboTableNames, true);

  return (
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="physicianName"
            labelPrompt="Name"
            labelStyles="w-[13rem] text-sm"
            datalist={protocolList}
            // defaultValue={newRow.}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="organization"
            labelPrompt="Organization"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_scanner_availability}
            // defaultValue={newRow.scan_available}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="department"
            labelPrompt="Department"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            // defaultValue={newRow.scanned_date}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="tel_primary"
            labelPrompt="Telephone"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_scanner_type}
            // defaultValue={newRow.combo_scanner_type}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="fax_primary"
            labelPrompt="Fax"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_scanner_location}
            // defaultValue={newRow.combo_scanner_location}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="request_date"
            labelPrompt="Request Date"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_yes_no}
            // defaultValue={newRow.vmri_analyzed}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="response_date"
            labelPrompt="Response Date"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_yes_no}
            // defaultValue={newRow.vmri_analyzed}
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
            // defaultValue={newRow.notes}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>
      </div>
    </div>
  );
};
