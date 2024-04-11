import { useEffect, useMemo, useState } from "react";
import FormField from "@/components/ui/formfield";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { CognitiveData, DefaultCognitiveData } from "@/lib/types";
import { generateChangeValidator, parseEvent } from "@/lib/functions"
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS, RANGE_CHECKS, REG_CHECKS } from "@/app/constants";

export const PopupWindow:React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  newRow: CognitiveData
}> = ({ changeHandler, newRow}) => {

  const comboTableNames = useMemo(() => [COMBOS.source_protocol], []);
  const COMBO_ENUM_MAP = useComboData(comboTableNames);
  const renderComment = newRow.source_protocol === "Outside medical records" 
                        || newRow.source_protocol === "Self-report/interviewer impression" 
                        || newRow.source_protocol === "Affiliated study";

  return (
      <div className="bg-[#DCD2B4] w-fit flex flex-col items-center rounded-md p-4 space-y-5">
  
        <div id="frameRow" className="flex flex-row space-x-1 w-full">
          <div id="visit-date" className="flex-grow-3 space-y-1">
            <FormField
              inputType="date"
              labelName="visit_date"
              labelPrompt="Visit Date"
              labelStyles="whitespace-nowrap w-[10rem] lg:w-auto"
              className="grid gap-1"
              inputStyles="w-2/3"
              onBlur={changeHandler}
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
            />
          </div>
          { renderComment && 
            <div id="comment" className="flex-grow-3 space-y-1">
              <FormField
                inputType="text"
                labelName="cog_comment"
                labelPrompt="Comment"
                className="grid gap-1"
                onBlur={changeHandler}
              />
            </div>
          }
          
          <div className="flex-grow-3 space-y-1">
            <p>Adrc Row:</p>
            <input
              type="checkbox"
              className="w-6 h-6"
              checked={false}
              onChange={changeHandler}
            />
          </div>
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
            />
            <FormField
              inputType="text"
              labelName="subjective_complaint"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandler}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="neuro_date"
              labelPrompt="Clinical Impression"
              labelStyles="w-[12rem]"
              onBlur={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="neuro_dx"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandler}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="dx_date"
              labelPrompt="ADRC Diagnosis"
              labelStyles="w-[12rem]"
              onBlur={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="dx"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandler}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="mmse_date"
              labelPrompt="MMSE"
              labelStyles="w-[12rem]"
              onBlur={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="mmse"
              labelPrompt=""
              labelStyles="w-[0rem]"
              pattern={REG_CHECKS.mmse}
              onBlur={changeHandler}
              activeValidation={true}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="moca_date"
              labelPrompt="MoCA"
              labelStyles="w-[12rem]"
              onBlur={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="moca"
              labelPrompt=""
              labelStyles="w-[0rem]"
              pattern={REG_CHECKS.moca}
              onBlur={changeHandler}
              activeValidation={true}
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
            />
            <FormField
              inputType="text"
              labelName="drs"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandler}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="cdr_date"
              labelPrompt="CDR Global"
              labelStyles="w-[12rem]"
              onBlur={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="cdr_glob"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandler}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="lm_date"
              labelPrompt="Logical Memory - Immediate"
              labelStyles="w-[12rem]"
              onBlur={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="lm_immediate_recall"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandler}
            />
          </div>
          <div className="flex flex-row gap-5">
            <FormField
              inputType="text"
              labelName="lm_delayed_recall"
              labelPrompt="Logical Memory - Delayed"
              labelStyles="w-[23rem]"
              onBlur={changeHandler}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="cs_date"
              labelPrompt="Craft Story - Immediate"
              labelStyles="w-[12rem]"
              onBlur={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="cs_immediate_recall"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandler}
            />
          </div>
          <div className="flex flex-row gap-5">
            <FormField
              inputType="text"
              labelName="cs_delayed_recall"
              labelPrompt="Craft Story - Delayed"
              labelStyles="w-[23rem]"
              onBlur={changeHandler}
            />
          </div>
        </div>
  
      </div>
  );
}
