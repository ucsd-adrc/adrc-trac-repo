import { useEffect, useMemo } from "react";
import FormField from "@/components/ui/formfield";
import { CognitiveData } from "@/lib/types";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS, REG_CHECKS } from "@/app/constants";
import React from "react";

export const PopupWindow: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: CognitiveData;
  clinicianDropdown: { [key: number]: string };
  protocolDropdown: { [key: number]: string };
  rowID?: Number;
}> = ({ changeHandler, rowData, clinicianDropdown, protocolDropdown }) => {
  const comboTableNames = useMemo(
    () => [
      COMBOS.source_protocol,
      COMBOS.clinical_impression_options_memory_screening,
      COMBOS.clinical_impression_options,
      COMBOS.yes_no,
    ],
    [],
  );
  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);
  const renderComment =
    COMBO_ENUM_MAP.combo_source_protocol[rowData.source_protocol] === "Outside medical records" ||
    COMBO_ENUM_MAP.combo_source_protocol[rowData.source_protocol] === "Self-report/interviewer impression" ||
    COMBO_ENUM_MAP.combo_source_protocol[rowData.source_protocol] === "Affiliated study";
  const commentDropdownDatalist = () => {
    switch (COMBO_ENUM_MAP.combo_source_protocol[rowData.source_protocol]) {
      case "Outside medical records":
        return clinicianDropdown;
      case "Self-report/interviewer impression":
        return clinicianDropdown;
      case "Affiliated study":
        return protocolDropdown;
      default:
        return [];
    }
  };
  const clinicalImpressionDropdownDatalist = () => {
    switch (COMBO_ENUM_MAP.combo_source_protocol[rowData.source_protocol]) {
      case "Memory screening":
        return COMBO_ENUM_MAP.combo_clinical_impression_options_memory_screening;
      case "Outside medical records":
      case "Self-report/interviewer impression":
      case "Affiliated study":
      case "Annual registry refresh":
        return COMBO_ENUM_MAP.combo_clinical_impression_options;
      default:
        return [];
    }
  };
  const renderClinicalImpressionOther = rowData.neuro_dx === "Other neurological diagnosis not listed";

  return (
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex w-full flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex flex-row gap-5">
          <div id="visit-date" className="flex-grow-3 space-y-1">
            <FormField
              inputType="date"
              labelName="visit_date"
              labelPrompt="Visit Date"
              labelStyles="text-sm"
              inputStyles="text-sm border shadow-sm"
              className="grid flex-1"
              onBlur={changeHandler}
              defaultValue={rowData.visit_date}
            />
          </div>
          <div id="source" className="flex-grow-2 space-y-1">
            <Dropdown
              labelName="source_protocol"
              labelPrompt="Source"
              datalist={COMBO_ENUM_MAP.combo_source_protocol}
              defaultValue={rowData.source_protocol}
              labelStyles="text-sm"
              inputStyles="text-sm border shadow-sm"
              byID
              onChange={changeHandler}
              className="grid flex-1"
            />
          </div>
          {renderComment && (
            <div id="comment" className="flex-grow-3 space-y-1">
              <Dropdown
                labelName="cog_comment"
                labelPrompt="Comment"
                datalist={commentDropdownDatalist()}
                defaultValue={rowData.cog_comment}
                labelStyles="text-sm"
                inputStyles="text-sm border shadow-sm w-96"
                onChange={changeHandler}
                className="grid flex-1"
              />
            </div>
          )}

          <label className="flex-grow-3">
            <p className="text-sm">ADRC Row:</p>
            <input type="checkbox" className="h-6 w-6" checked={Number(rowData.yr_in_study) > 0} disabled />
          </label>
        </div>

        <div className="flex flex-row">
          <div className="ml-52 w-[9rem] font-bold">Date</div>
          <div className="ml-2 w-[13rem] font-bold">Value</div>
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="contact_memory_prob_onset_yr"
            labelPrompt="Subjective Complaint"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm gap-0"
            onBlur={changeHandler}
            defaultValue={rowData.contact_memory_prob_onset_yr}
            className="flex flex-1 gap-0"
            disabled={rowData.contact_memory_prob === "Yes" ? false : true}
          />
          <Dropdown
            labelName="contact_memory_prob"
            labelPrompt=""
            datalist={COMBO_ENUM_MAP.combo_yes_no}
            inputStyles="text-sm border shadow-sm"
            onChange={changeHandler}
            defaultValue={rowData.contact_memory_prob}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="neuro_date"
            labelPrompt="Clinical Impression"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            onBlur={changeHandler}
            defaultValue={rowData.neuro_date}
            className="flex flex-1 gap-0"
          />
          <Dropdown
            labelName="neuro_dx"
            labelPrompt=""
            datalist={clinicalImpressionDropdownDatalist()}
            defaultValue={rowData.neuro_dx}
            inputStyles="text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex flex-1"
          />
          {renderClinicalImpressionOther && (
            <FormField
              inputType="text"
              labelName="neuro_comment"
              labelPrompt=""
              labelStyles="w-[1rem]"
              inputStyles="text-sm border shadow-sm"
              onBlur={changeHandler}
              defaultValue={rowData.neuro_dx_other}
            />
          )}
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="dx_date"
            labelPrompt="ADRC Diagnosis"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            onBlur={changeHandler}
            className="flex flex-1 gap-0"
            defaultValue={rowData.dx_date}
          />
          <FormField
            inputType="text"
            labelName="dx"
            labelPrompt=""
            inputStyles="text-sm border shadow-sm"
            className="flex flex-1"
            onBlur={changeHandler}
            defaultValue={rowData.dx}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="mmse_date"
            labelPrompt="MMSE"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            onBlur={changeHandler}
            defaultValue={rowData.mmse_date}
            className="flex flex-1 gap-0"
          />
          <FormField
            inputType="number"
            labelName="mmse"
            labelPrompt=""
            inputStyles="text-sm border shadow-sm"
            className="flex flex-1"
            pattern={REG_CHECKS.mmse}
            onBlur={changeHandler}
            activeValidation={true}
            defaultValue={rowData.mmse > 0 ? rowData.mmse : ""}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="moca_date"
            labelPrompt="MoCA"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            onBlur={changeHandler}
            defaultValue={rowData.moca_date}
            className="flex flex-1 gap-0"
          />
          <FormField
            inputType="number"
            labelName="moca"
            labelPrompt=""
            inputStyles="text-sm border shadow-sm"
            className="flex flex-1"
            pattern={REG_CHECKS.moca}
            onBlur={changeHandler}
            activeValidation={true}
            defaultValue={rowData.moca > 0 ? rowData.moca : ""}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="number"
            labelName="moca_mis"
            labelPrompt="MoCA MIS"
            labelStyles="w-[13rem] text-sm mr-2"
            inputStyles="text-sm border shadow-sm ml-36"
            pattern={REG_CHECKS.moca_mis}
            onBlur={changeHandler}
            defaultValue={rowData.moca_mis > 0 ? rowData.moca_mis : ""}
            activeValidation={true}
            className="flex flex-1 gap-0"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="number"
            labelName="t_moca"
            labelPrompt="T-MoCA"
            labelStyles="w-[13rem] text-sm mr-2"
            inputStyles="text-sm border shadow-sm ml-36"
            pattern={REG_CHECKS.t_moca}
            onBlur={changeHandler}
            defaultValue={rowData.t_moca > 0 ? rowData.t_moca : ""}
            activeValidation={true}
            className="flex flex-1 gap-0"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="drs_date"
            labelPrompt="DRS"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            onBlur={changeHandler}
            className="flex flex-1 gap-0"
            defaultValue={rowData.drs_date}
          />
          <FormField
            inputType="number"
            labelName="drs"
            labelPrompt=""
            inputStyles="text-sm border shadow-sm"
            className="flex flex-1"
            onBlur={changeHandler}
            defaultValue={rowData.drs > 0 ? rowData.drs : ""}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="date"
            labelName="cdr_date"
            labelPrompt="CDR Global"
            labelStyles="w-[13rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            onBlur={changeHandler}
            defaultValue={rowData.cdr_date}
            className="flex flex-1 gap-0"
          />
          <FormField
            inputType="number"
            labelName="cdr_glob"
            labelPrompt=""
            inputStyles="text-sm border shadow-sm"
            className="flex flex-1"
            onBlur={changeHandler}
            defaultValue={rowData.cdr_glob > 0 ? rowData.cdr_glob : ""}
            step={"any"}
          />
        </div>
      </div>
    </div>
  );
};
