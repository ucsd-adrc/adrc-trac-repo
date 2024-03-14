import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { CognitiveData, DefaultCognitiveData } from "@/lib/types";
import { parseEvent } from "@/lib/functions"

export const PopupWindow:React.FC<{
  togglePopup: (up: boolean) => void, 
  setLocalData: (newRow: CognitiveData) => void,
  subject_id: number
}> = ({ togglePopup, setLocalData, subject_id}) => {

  const [newRow, setNewRow] = useState<CognitiveData>({...DefaultCognitiveData, subject_id: subject_id})

  const changeHandlerRow = (
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent
  ) => {
    const [fieldname, newVal] = parseEvent(newRow, event) as [keyof CognitiveData, CognitiveData[keyof CognitiveData]]
    if (!fieldname) {
      return
    }

    // use spread operator to deep copy, modifying the changed field
    const newData = {
      ...newRow,
      [fieldname]: newVal,
    }

    setNewRow(newData)
    console.log(newData);
  }

  const handleSave = () => {
    setLocalData(newRow);

    // add POST functionality here

    togglePopup(false);
  }

  const cancel = () => {
    // Close the popup 
    togglePopup(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
      <div className="bg-[#DCD2B4] w-fit flex flex-col items-center rounded-md p-4 space-y-5">
        <button className="text-black rounded-3xl self-end" onClick={cancel}> <XMarkIcon className="h-8" /> </button>
        <h2>Enter data for visit and push SUBMIT </h2>
  
        <div id="frameRow" className="flex flex-row space-x-1 w-full">
          <div id="visit-date" className="flex-grow-3 space-y-1">
            <FormField
              inputType="date"
              labelName="visit_date"
              labelPrompt="Visit Date"
              labelStyles="whitespace-nowrap w-[10rem] lg:w-auto"
              className="grid gap-1"
              inputStyles="w-2/3"
              onBlur={changeHandlerRow}
            />
          </div>
          <div id="source" className="flex-grow-2 space-y-1">
            <FormField
              inputType="text"
              labelName="source_protocol"
              labelPrompt="Source"
              className="grid gap-1"
              onBlur={changeHandlerRow}
            />
          </div>
          <div id="comment" className="flex-grow-3 space-y-1">
            <FormField
              inputType="text"
              labelName="cog_comment"
              labelPrompt="Comment"
              className="grid gap-1"
              onBlur={changeHandlerRow}
            />
          </div>
          <div className="flex-grow-3 space-y-1">
            <p>Adrc Row:</p>
            <input
              type="checkbox"
              className="w-6 h-6"
              checked={false}
              onChange={changeHandlerRow}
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
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="subjective_complaint"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="neuro_date"
              labelPrompt="Clinical Impression"
              labelStyles="w-[12rem]"
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="neuro_dx"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="dx_date"
              labelPrompt="ADRC Diagnosis"
              labelStyles="w-[12rem]"
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="dx"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="mmse_date"
              labelPrompt="MMSE"
              labelStyles="w-[12rem]"
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="mmse"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="moca_date"
              labelPrompt="MoCA"
              labelStyles="w-[12rem]"
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="moca"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="text"
              labelName="moca_mis"
              labelPrompt="MoCA MIS"
              labelStyles="w-[23rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="text"
              labelName="t_moca"
              labelPrompt="T-MoCA"
              labelStyles="w-[23rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="drs_date"
              labelPrompt="DRS"
              labelStyles="w-[12rem]"
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="drs"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="cdr_date"
              labelPrompt="CDR Global"
              labelStyles="w-[12rem]"
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="cdr_glob"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="lm_date"
              labelPrompt="Logical Memory - Immediate"
              labelStyles="w-[12rem]"
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="lm_immediate_recall"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>
          <div className="flex flex-row gap-5">
            <FormField
              inputType="text"
              labelName="lm_delayed_recall"
              labelPrompt="Logical Memory - Delayed"
              labelStyles="w-[23rem]"
              onBlur={changeHandlerRow}
            />
          </div>

          <div className="flex flex-row gap-5">
            <FormField
              inputType="date"
              labelName="cs_date"
              labelPrompt="Craft Story - Immediate"
              labelStyles="w-[12rem]"
              onBlur={changeHandlerRow}
            />
            <FormField
              inputType="text"
              labelName="cs_immediate_recall"
              labelPrompt=""
              labelStyles="w-[0rem]"
              onBlur={changeHandlerRow}
            />
          </div>
          <div className="flex flex-row gap-5">
            <FormField
              inputType="text"
              labelName="cs_delayed_recall"
              labelPrompt="Craft Story - Delayed"
              labelStyles="w-[23rem]"
              onBlur={changeHandlerRow}
            />
          </div>
        </div>
  
        <h3 className="left-0">NOTE: Data will automatically be added into row by date</h3>
        <button className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={handleSave}> SUBMIT </button>

      </div>
    </div>
  );
}
