import { useEffect, useMemo } from "react";
import FormField from "@/components/ui/formfield";
import { CognitiveData } from "@/lib/types";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS, REG_CHECKS } from "@/app/constants";
import React from "react";

export const PopupWindow: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  newRow: CognitiveData;
  scoreID?: Number;
}> = ({ changeHandler, newRow }) => {
  const comboTableNames = useMemo(
    () => [
      COMBOS.source_protocol,
      COMBOS.clinical_impression_options_memory_screening,
      COMBOS.clinical_impression_options,
    ],
    [],
  );
  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);
  const renderComment =
    COMBO_ENUM_MAP.combo_source_protocol[newRow.source_protocol] === "Outside medical records" ||
    COMBO_ENUM_MAP.combo_source_protocol[newRow.source_protocol] === "Self-report/interviewer impression" ||
    COMBO_ENUM_MAP.combo_source_protocol[newRow.source_protocol] === "Affiliated study";
  const clinicalImpressionDropdownDatalist = () => {
    switch (COMBO_ENUM_MAP.combo_source_protocol[newRow.source_protocol]) {
      case "Memory screening": {
        console.log(COMBO_ENUM_MAP.combo_clinical_impression_options_memory_screening);
        return COMBO_ENUM_MAP.combo_clinical_impression_options_memory_screening;
      }
      case "Outside medical records":
      case "Self-report/interviewer impression":
      case "Affiliated study":
      case "Annual registry refresh": {
        console.log(COMBO_ENUM_MAP.combo_clinical_impression_options);
        return COMBO_ENUM_MAP.combo_clinical_impression_options;
      }
      default:
        return [];
    }
  };
  const renderClinicalImpressionOther = newRow.neuro_dx === "Other neurological diagnosis not listed";

  return (
    <div className="flex w-fit flex-col items-center space-y-5 rounded-md bg-[#DCD2B4] p-4">
      <div id="frameRow" className="flex w-full flex-row space-x-1">
        <div id="visit-date" className="flex-grow-3 space-y-1">
          <FormField
            inputType="date"
            labelName="visit_date"
            labelPrompt="Visit Date"
            labelStyles="whitespace-nowrap w-[10rem] lg:w-auto"
            className="grid gap-1"
            inputStyles="w-2/3"
            onBlur={changeHandler}
            defaultValue={newRow.visit_date}
          />
        </div>
        <div id="source" className="flex-grow-2 space-y-1">
          <Dropdown
            labelName="source_protocol"
            labelPrompt="Source"
            datalist={COMBO_ENUM_MAP.combo_source_protocol}
            defaultValue={newRow.source_protocol}
            inputStyles="w-[9rem] text-sm text-clip border shadow-sm"
            onChange={changeHandler}
            className="grid gap-1"
            byID
          />
        </div>
        {renderComment && (
          <div id="comment" className="flex-grow-3 space-y-1">
            <FormField
              inputType="text"
              labelName="cog_comment"
              labelPrompt="Comment"
              className="grid gap-1"
              onBlur={changeHandler}
              defaultValue={newRow.cog_comment}
            />
          </div>
        )}

        <label className="flex-grow-3 space-y-1">
          <p>ADRC Row:</p>
          <input
            type="checkbox"
            className="h-6 w-6"
            checked={Number(newRow.yr_in_study) > 0}
            onChange={(e) => e.preventDefault()}
          />
        </label>

      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-row justify-center gap-10">
          <h3 className="pr-10">Date</h3>
          <h3 className="pl-5">Value</h3>
          <h3 className="px-20"></h3>
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="subjective_complaint_date"
            labelPrompt="Subjective Complaint"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.subjective_complaint_date}
          />
          <FormField
            inputType="text"
            labelName="subjective_complaint"
            labelPrompt=""
            labelStyles="w-[0rem]"
            onBlur={changeHandler}
            defaultValue={newRow.subjective_complaint}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="neuro_date"
            labelPrompt="Clinical Impression"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.neuro_date}
          />
          <Dropdown
            labelName="neuro_dx"
            labelPrompt=""
            datalist={clinicalImpressionDropdownDatalist()}
            defaultValue={newRow.neuro_dx}
            inputStyles="w-[12rem] text-sm text-clip border shadow-sm"
            onChange={changeHandler}
            className="grid gap-1"
            byID
          />
          {renderClinicalImpressionOther && (
            <FormField
              inputType="text"
              labelName="neuro_comment"
              labelPrompt=""
              labelStyles="w-[1rem]"
              onBlur={changeHandler}
              defaultValue={newRow.neuro_dx_other}
            />
          )}
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="dx_date"
            labelPrompt="ADRC Diagnosis"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.dx_date}
          />
          <FormField 
            inputType="text" 
            labelName="dx" 
            labelPrompt="" 
            labelStyles="w-[0rem]" 
            onBlur={changeHandler} 
            defaultValue={newRow.dx}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="mmse_date"
            labelPrompt="MMSE"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.mmse_date}
          />
          <FormField 
            inputType="text" 
            labelName="mmse" 
            labelPrompt="" 
            labelStyles="w-[0rem]" 
            pattern={REG_CHECKS.mmse}
            onBlur={changeHandler}
            activeValidation={true}
            defaultValue={newRow.mmse > 0? newRow.mmse: ""}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="moca_date"
            labelPrompt="MoCA"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.moca_date}
          />
          <FormField 
            inputType="text" 
            labelName="moca" 
            labelPrompt="" 
            labelStyles="w-[0rem]" 
            pattern={REG_CHECKS.moca}
            onBlur={changeHandler}
            activeValidation={true} 
            defaultValue={newRow.moca > 0? newRow.moca: ""}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="text"
            labelName="moca_mis"
            labelPrompt="MoCA MIS"
            labelStyles="w-[23rem]"
            pattern={REG_CHECKS.moca_mis}
            onBlur={changeHandler}
            defaultValue={newRow.moca_mis > 0? newRow.moca_mis: ""}
            activeValidation={true}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="text"
            labelName="t_moca"
            labelPrompt="T-MoCA"
            labelStyles="w-[23rem]"
            pattern={REG_CHECKS.t_moca}
            onBlur={changeHandler}
            defaultValue={newRow.t_moca > 0? newRow.t_moca: ""}
            activeValidation={true}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="drs_date"
            labelPrompt="DRS"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.drs_date}
          />
          <FormField 
            inputType="text" 
            labelName="drs" 
            labelPrompt="" 
            labelStyles="w-[0rem]" 
            onBlur={changeHandler} 
            defaultValue={newRow.drs > 0? newRow.drs: ""}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="cdr_date"
            labelPrompt="CDR Global"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.cdr_date}
          />
          <FormField
            inputType="text"
            labelName="cdr_glob"
            labelPrompt=""
            labelStyles="w-[0rem]"
            onBlur={changeHandler}
            defaultValue={newRow.cdr_glob > 0? newRow.cdr_glob: ""}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="lm_date"
            labelPrompt="Logical Memory - Immediate"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.lm_date}
          />
          <FormField
            inputType="text"
            labelName="lm_immediate_recall"
            labelPrompt=""
            labelStyles="w-[0rem]"
            onBlur={changeHandler}
            defaultValue={newRow.lm_immediate_recall > 0? newRow.lm_immediate_recall: ""}
          />
        </div>
        <div className="flex flex-row gap-5">
          <FormField
            inputType="text"
            labelName="lm_delayed_recall"
            labelPrompt="Logical Memory - Delayed"
            labelStyles="w-[23rem]"
            onBlur={changeHandler}
            defaultValue={newRow.lm_delayed_recall > 0? newRow.lm_delayed_recall: ""}
          />
        </div>

        <div className="flex flex-row gap-5">
          <FormField
            inputType="date"
            labelName="cs_date"
            labelPrompt="Craft Story - Immediate"
            labelStyles="w-[12rem]"
            onBlur={changeHandler}
            defaultValue={newRow.cs_date}
          />
          <FormField
            inputType="text"
            labelName="cs_immediate_recall"
            labelPrompt=""
            labelStyles="w-[0rem]"
            onBlur={changeHandler}
            defaultValue={newRow.cs_immediate_recall > 0? newRow.cs_immediate_recall: ""}
          />
        </div>
        <div className="flex flex-row gap-5">
          <FormField
            inputType="text"
            labelName="cs_delayed_recall"
            labelPrompt="Craft Story - Delayed"
            labelStyles="w-[23rem]"
            onBlur={changeHandler}
            defaultValue={newRow.cs_delayed_recall > 0? newRow.cs_delayed_recall: ""}
          />
        </div>
      </div>
    </div>
  );
};
