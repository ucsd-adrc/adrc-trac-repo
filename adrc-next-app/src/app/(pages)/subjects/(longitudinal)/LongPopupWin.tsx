import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { DefaultVisitsData, VisitsData } from "@/lib/types"
import { ENDPOINTS, ENUM_COMBO_FEEDBACK_LETTER_SENT, ENUM_COMBO_YES_NO_MAYBE, 
  ENUM_COMBO_YES_NO_NA, ENUM_VISITS_COMP_MADE, CHECK_OPTIONS_TRANSPORTATION_MAP,
  ENUM_COORDINATOR_LOCATION, ENUM_MD_LOCATION, ENUM_PSYCH_LOCATION } from "@/app/constants";
import { parseEvent } from "@/lib/functions"

export const PopupWindow:React.FC<{ 
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  newRow: VisitsData
  physicianDropdown: {[key: number] : string},
  }> = ({ changeHandler, newRow, physicianDropdown }) => {
    
  const formFields1 = [
    {
      labelPrompt: "Coordinator",
      labelName1: "exam_date",
      labelName2: "visit_coordinator",
      labelName3: "coordinator_location",
      datalist: ENUM_COORDINATOR_LOCATION
    },
    {
      labelPrompt: "MD",
      labelName1: "neuro_date",
      labelName2: "visit_md",
      labelName3: "md_location",
      datalist: ENUM_MD_LOCATION
    },
    {
      labelPrompt: "Psychometrist",
      labelName1: "psych_date",
      labelName2: "visit_psychometrist",
      labelName3: "psychometrist_location",
      datalist: ENUM_PSYCH_LOCATION
    },
    {
      labelPrompt: "Biometrist",
      labelName1: "biometrics_date",
      labelName2: "visit_biometrist",
      labelName3: "",
      datalist: []
    }
  ];

  const formFields2 = [
    {
      labelPrompt: "NCRAD Collected",
      labelName: "ncrad_date_collected"
    },
    {
      labelPrompt: "MCRAD Sent",
      labelName: "ncrad_date_sent"
    },
    {
      labelPrompt: "Local Lab Sent",
      labelName: "local_lab_date_sent"
    }
  ];

  const formFields3 = [
    {
      labelPrompt: "Diagnosis Call Made",
      labelName: "diagnosis_call_made",
      inputType: "dropdown",
      datalist: ENUM_COMBO_YES_NO_NA
    },
    {
      labelPrompt: "Diagnosis Call Note",
      labelName: "diagnosis_call_note",
      inputType: "text",
      datalist: []
    },
    {
      labelPrompt: "Diagnosis Letter Sent",
      labelName: "diagnosis_letter_sent",
      inputType: "dropdown",
      datalist: ENUM_COMBO_YES_NO_NA
    },
    {
      labelPrompt: "Feedback Letter Sent",
      labelName: "feedback_letter_sent",
      inputType: "dropdown",
      datalist: ENUM_COMBO_FEEDBACK_LETTER_SENT
    },
    {
      labelPrompt: "Appointment Letter Sent",
      labelName: "apt_letter_sent",
      inputType: "dropdown",
      datalist: ENUM_COMBO_YES_NO_MAYBE
    },
    {
      labelPrompt: "Transportation Provided",
      labelName: "visit_transportation_provided",
      inputType: "checkbox",
      datalist: []
    },
    {
      labelPrompt: "Voucher Offered",
      labelName: "compensation_made",
      inputType: "dropdown",
      datalist: ENUM_VISITS_COMP_MADE
    },
    {
      labelPrompt: "Voucher Note",
      labelName: "compensation_note",
      inputType: "textarea",
      datalist: []
    }
  ]
    
  return (
    //<div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
      <div className="bg-[#DCD2B4] w-fit flex flex-col items-center rounded-md p-4 space-y-5">
  
        <div id="frameRow" className="flex flex-row space-x-10">
          <div id="yr_in_study" className="flex-grow-2 space-y-1">
            <FormField
              inputType="number"
              labelName="yr_in_study"
              labelPrompt="ADRC Year"
              className="grid gap-1"
              inputStyles="w-fit"
              onBlur={changeHandler}
            />
          </div>
          <div id="uds_yr" className="flex-grow-2 space-y-1">
            <FormField
              inputType="number"
              labelName="uds_yr"
              labelPrompt="UDS Year"
              className="grid gap-1"
              inputStyles="w-fit"
              onBlur={changeHandler}
            />
          </div>
        </div>

        <div id="mid block" className="flex flex-row gap-16">
          <div id="left col" className="flex flex-col gap-8 content-start">
            <div className="flex flex-col gap-5">
              {formFields1.map((field, index) => (
                <div key={field.labelName1} className="flex flex-row gap-5 items-end">
                  <p className="w-[10rem] shrink-0"> {field.labelPrompt} </p>
                  <FormField
                    inputType="date"
                    labelName={field.labelName1}
                    labelPrompt={index == 0 ? "Exam Date": ""}
                    labelStyles="text-base"
                    className={index == 0 ? "grid gap-2" : " "}
                    onBlur={changeHandler}
                  />
                  
                  <Dropdown
                    labelName={field.labelName2}
                    labelPrompt={index == 0 ? "Name": ""}
                    labelStyles="text-base"
                    datalist={physicianDropdown}
                    defaultValue={(newRow as any)[field.labelName2] as number}
                    inputStyles="w-40 text-clip overflow-hidden"
                    onChange={changeHandler}
                    byID
                    className={index == 0 ? "grid gap-2" : " "}
                  />

                  {field.labelName2 !== "visit_biometrist" ? 
                    <Dropdown
                      labelName={field.labelName3}
                      labelPrompt={index == 0 ? "Location": ""}
                      labelStyles="text-base"
                      datalist={field.datalist}
                      defaultValue={(newRow as any)[field.labelName3]}
                      inputStyles="w-40 text-clip overflow-hidden"
                      onChange={changeHandler}
                      className={index == 0 ? "grid gap-2" : " "}
                    />
                    : null} 
                  
                </div>
              ))}
            </div>
      
            <div className="flex flex-col gap-5 content-start">
              {formFields2.map((field) => (
                <div key={field.labelName} className="flex flex-row gap-5">
                  <FormField
                    inputType="date"
                    labelName={field.labelName}
                    labelPrompt={field.labelPrompt}
                    labelStyles="text-base w-[10.5rem]"
                    onBlur={changeHandler}
                  />
                </div>
              ))} 
            </div>

            <FormField
              inputType="textarea"
              labelName="notes"
              labelPrompt="Note"
              labelStyles="text-base"
              onBlur={changeHandler}
            />
          </div>

          <div id="right col" className="flex flex-col gap-8 content-start">
            <div></div>
            <div id="diagnosis" className="flex flex-col gap-5">
              {formFields3.map((field, index) => (
                field.inputType === "dropdown" ?
                <div key={field.labelName}>
                  <Dropdown
                    labelName={field.labelName}
                    labelPrompt={field.labelPrompt}
                    defaultValue={(newRow as any)[field.labelName]}
                    datalist={field.datalist}
                    onChange={changeHandler}
                    inputStyles="w-20 text-clip overflow-hidden"
                    labelStyles="text-base w-[13rem]"
                  /> 
                </div> :

                <div key={field.labelName}>
                  <FormField
                    inputType={field.inputType}
                    labelName={field.labelName}
                    labelPrompt={field.labelPrompt}
                    labelStyles="text-base w-[13rem]"
                    onBlur={changeHandler}
                    checkOptionsMap={CHECK_OPTIONS_TRANSPORTATION_MAP({
                      visit_transportation_provided: (newRow as any)[field.labelName],
                    })}
                    onChange={field.inputType === "checkbox" ? changeHandler: ()=>{}}
                  />
                </div>
              ))}
            </div>
          
          </div>
        </div>

      </div>
    //</div>
  );
  }