import { useMemo } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { LabLpData } from "@/lib/types";

export const LPPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  newRow: LabLpData;
  protocolList: { [key: number]: string };
  clinicianList: { [key: number]: string };
}> = ({ changeHandler, newRow, protocolList, clinicianList }) => {
  const comboTableNames = useMemo(() => [COMBOS.yes_no], []);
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
            defaultValue={newRow.protocol_id}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="scheduled_date"
            labelPrompt="Date Scheduled"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={newRow.scheduled_date}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="extracted_date"
            labelPrompt="Date Extracted"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={newRow.extracted_date}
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
            defaultValue={newRow.adrc_visit}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="number"
            labelName="ccs_extracted"
            labelPrompt="CC Extracted (99 = Unknown)"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={newRow.ccs_extracted}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="text"
            labelName="csf_sid"
            labelPrompt="CSF ID"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={newRow.csf_sid}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="analyzed"
            labelPrompt="Analyzed"
            labelStyles="w-[13rem] text-sm"
            datalist={ENUM_COMBOS.combo_yes_no}
            defaultValue={newRow.analyzed}
            inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="ncrad_collected_date"
            labelPrompt="NCRAD Collected"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={newRow.ncrad_collected_date}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="ncrad_sent_date"
            labelPrompt="NCRAD Sent"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={newRow.ncrad_sent_date}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="local_lab_send_date"
            labelPrompt="Local Lab Sent"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={newRow.local_lab_send_date}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="clinician"
            labelPrompt="Clinician"
            labelStyles="w-[13rem] text-sm"
            datalist={clinicianList}
            defaultValue={newRow.clinician}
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
            defaultValue={newRow.notes}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>
      </div>
    </div>
  );
};
