import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { DefaultVisitsData, VisitsData } from "@/lib/types"
import { parseEvent } from "@/lib/functions";
import { ENUM_COMBO_FEEDBACK_LETTER_SENT, ENUM_COMBO_YES_NO_MAYBE, 
  ENUM_COMBO_YES_NO_NA, ENUM_VISITS_COMP_MADE, CHECK_OPTIONS_TRANSPORTATION_MAP } from "@/app/constants";

export function PopupWindow({ togglePopup, changeHandler, updateData, physicianDropdown }: { 
    togglePopup: (up:boolean) => void , 
    changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
    updateData: (newRow: VisitsData) => void,
    physicianDropdown: {[key: number] : string}
    }) {

  const [newRow, setNewRow] = useState<VisitsData>(DefaultVisitsData)

  const changeHandlerRow = (
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent
  ) => {
    const [fieldname, newVal] = parseEvent(newRow, event) as [keyof VisitsData, VisitsData[keyof VisitsData]]
    if (!fieldname) {
      return
    }

    // use spread operator to deep copy, modifying the changed field
    const newData = {
      ...newRow,
      [fieldname]: newVal,
    }

    setNewRow(newData)
    console.log(newRow)
  }

    const handleSave = () => {
      // Call the updateData function passed down from the parent component
      updateData(newRow);
  
      // Close the popup 
      togglePopup(false);
    };
    const cancel = () => {
      // Close the popup 
      togglePopup(false);
    };
    
    const formFields1 = [
      {
        labelPrompt: "Nurse",
        labelName1: "exam_date",
        labelName2: "visit_coordinator",
      },
      {
        labelPrompt: "MD",
        labelName1: "neuro_date",
        labelName2: "visit_md",
      },
      {
        labelPrompt: "Psychometrist",
        labelName1: "psych_date",
        labelName2: "visit_psychometrist",
      },
      {
        labelPrompt: "Biometrist",
        labelName1: "biometrics_date",
        labelName2: "visit_biometrist",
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
            <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
              <div className="bg-[#DCD2B4] w-fit flex flex-col items-center rounded-md p-4 space-y-5">
                <button className="text-black rounded-3xl self-end" onClick={cancel}> <XMarkIcon className="h-8" /> </button>
                <h2>Enter data for visit and push SUBMIT </h2>
                {/* ... your existing code for form fields ... */}
          
                <div id="frameRow" className="flex flex-row space-x-10">
                  <div id="yr_in_study" className="flex-grow-2 space-y-1">
                    <FormField
                      inputType="number"
                      labelName="yr_in_study"
                      labelPrompt="ADRC Year"
                      className="grid gap-1"
                      inputStyles="w-fit"
                      onBlur={changeHandlerRow}
                    />
                  </div>
                  <div id="uds_yr" className="flex-grow-2 space-y-1">
                    <FormField
                      inputType="number"
                      labelName="uds_yr"
                      labelPrompt="UDS Year"
                      className="grid gap-1"
                      inputStyles="w-fit"
                      onBlur={changeHandlerRow}
                    />
                  </div>
                </div>
          
                {/* ... your existing code for form fields ... */}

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
                            onBlur={changeHandlerRow}
                          />
                          
                          <Dropdown
                            labelName={field.labelName2}
                            labelPrompt={index == 0 ? "Name": ""}
                            labelStyles="text-base"
                            datalist={physicianDropdown}
                            defaultValue={(newRow as any)[field.labelName2] as number}
                            inputStyles="w-40 text-clip overflow-hidden"
                            onChange={changeHandlerRow}
                            byID
                            className={index == 0 ? "grid gap-2" : " "}
                          />
                          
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
                            onBlur={changeHandlerRow}
                          />
                        </div>
                      ))} 
                    </div>

                    <FormField
                      inputType="textarea"
                      labelName="notes"
                      labelPrompt="Note"
                      labelStyles="text-base"
                      onBlur={changeHandlerRow}
                    />
                  </div>

                  <div id="right col" className="flex flex-col gap-8 content-start">
                    <div></div>
                    <div id="diagnosis" className="flex flex-col gap-5">
                      {formFields3.map((field, index) => (
                        field.inputType === "dropdown" ?
                          <Dropdown
                            labelName={field.labelName}
                            labelPrompt={field.labelPrompt}
                            defaultValue={(newRow as any)[field.labelName]}
                            datalist={field.datalist}
                            onChange={changeHandlerRow}
                            inputStyles="w-20 text-clip overflow-hidden"
                            labelStyles="text-base w-[13rem]"
                          /> :

                          <FormField
                            inputType={field.inputType}
                            labelName={field.labelName}
                            labelPrompt={field.labelPrompt}
                            labelStyles="text-base w-[13rem]"
                            onBlur={changeHandlerRow}
                            checkOptionsMap={CHECK_OPTIONS_TRANSPORTATION_MAP({
                              visit_transportation_provided: (newRow as any)[field.labelName],
                            })}
                            onChange={field.inputType === "checkbox" ? changeHandlerRow: ()=>{}}
                          />
                      ))}
                    </div>
                    
                    {/*
                    <div id="finish" className="flex flex-col gap-5">
                      {formFields4.map((field, index) => (
                        field.inputType === "dropdown" ? 
                          <Dropdown
                            labelName={field.labelName}
                            labelPrompt={field.labelPrompt}
                            defaultValue=""
                            //datalist={ENUM_COMBO_YES_NO_UNKNOWN}
                            onChange={changeHandler}
                            inputStyles="w-20 text-clip overflow-hidden"
                            labelStyles="text-base w-[13rem]"
                          /> : 

                          <FormField
                            inputType={field.inputType}
                            labelName={field.labelName}
                            labelPrompt={field.labelPrompt}
                            labelStyles="text-base w-[13rem]"
                            onBlur={(event) => {
                                handleDateChange((event.target as HTMLInputElement).value, field.labelName)
                              
                            }}
                          />
                      ))}
                    </div> */}
                  </div>
                </div>
                


                <h3 className="left-0">NOTE: Data will automatically be added into row by date</h3>
                <button className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={handleSave}> SUBMIT </button>

              </div>
            </div>
          );
  }