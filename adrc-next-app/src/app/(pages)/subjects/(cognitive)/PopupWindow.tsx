import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import { XMarkIcon } from "@heroicons/react/24/solid";
import Dropdown from "@/components/ui/dropdown";
import { ENUM_COGNITIVE_CLINICAL_IMPRESSION, ENUM_COGNITIVE_SOURCE, ENUM_YES_NO } from "@/app/constants";

type CognitiveData = {
    ardc_visit_number: string;
    date: string;
    mmse: number;
    moca: number;
    drs: number;
    cdr: number;
    immed_1: number;
    delay_1: number;
    immed_2: number;
    delay_2: number;
    subjective_complaint: string;
    clinical_impression: string;
    adrc_diagnosis: string;
    source_protocol: string;
    comment: string;
  };

export function PopupWindow({ togglePopup, changeHandler, updateData, Array_size }: { 
    togglePopup: () => void , 
    changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
    updateData: (dataArray: { labelName: string; date: string; value: any }[],
      dateArray: string,
      source: string,
      edit: boolean,
      sizeArray: number,
      setAdrc: boolean,
      comment: string) => void;

    Array_size: number  
    }) {


        const [visitDate, setVisitDate] = useState<string>("");
        const [source, setSource] = useState<string>("");
        const [comment, setComment] = useState<string>("");
        const [adrcVal, setAdrcVal] = useState<boolean>(false);
        

        const [rows, setRows] = useState<CognitiveData[]>([]);

        const [formData, setFormData] = useState<{ labelName: string; date: string; value: any }[]>([]);

        const handleFormFieldChange = (labelName: string, date: string, value: string) => {
          const field = formFields.find((f) => f.labelName === labelName);
          // Check if the labelName already exists in formData
          const existingIndex = formData.findIndex((item) => item.labelName === labelName);
        
          if (existingIndex !== -1) {
            // If the labelName exists, update the value
            const updatedFormData = [...formData];
            updatedFormData[existingIndex] = { labelName, date, value };
            setFormData(updatedFormData);
          } else {
            // If the labelName doesn't exist, add a new entry
            //setFormData((prevFormData) => [...prevFormData, { labelName, date,  value }]);
            const newValue = field?.thirdfield ? { value, date } : value;
            setFormData((prevFormData) => [...prevFormData, { labelName, date, value: newValue }]);
          }
        };

        const [dates, setDates] = useState<{ [key: string]: string }>({});

  const handleDateChange = (String: string, labelName: string) => {
    //setDates((prevDates) => ({ ...prevDates, [labelName]: String }));
    setDates((prevDates) => {
      let updatedDates = { ...prevDates };
      if (labelName === "Logical Memory") {
        updatedDates.immed_1 = String;
        updatedDates.delay_1 = String; 
      } else if (labelName === "Craft Story") {
        updatedDates.immed_2 = String;
        updatedDates.delay_2 = String; 
      } else {
        updatedDates[labelName] = String;
      }
      return updatedDates;
    });
  };

  const getDateForLabel = (labelName: string): string  => {
    return dates[labelName];
  };

        const handleSave = () => {
          // Call the updateData function passed down from the parent component
          updateData(formData ,visitDate, source, false, Array_size,adrcVal ,comment  );
      
          // Close the popup 
          togglePopup();
        };
        const cancel = () => {
          // Close the popup 
          togglePopup();
        };
        
    const formFields = [
            {
              labelName: "Subjective Complaint",
              thirdfield: false,
            },
            {
              labelName: "Clinical Impression",
              thirdfield: false,
            },
            {
              labelName: "MOCA",
              thirdfield: false,
            },
            {
              labelName: "MMSE",
              thirdfield: false,
            },
            {
              labelName: "DRS",
              thirdfield: false,
            },
            {
              labelName: "CDR Global",
              thirdfield: false,
            },
            {
              labelName: "Logical Memory",
              thirdfield: true,

            },           
            {
              labelName: "Craft Story",
              thirdfield: true,
            },
            // Add more dropdown fields here
          ];
    
          return (
            <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
              <div className="bg-[#DCD2B4] w-fit flex flex-col items-center rounded-md p-4 space-y-5">
                <button className="text-black rounded-3xl self-end" onClick={cancel}> <XMarkIcon className="h-8" /> </button>
                <h2>Enter data for visit and push SUBMIT </h2>
                {/* ... your existing code for form fields ... */}
          
                <div id="frameRow" className="flex flex-row space-x-1 w-full">
                  <div id="visit-date" className="flex-grow-3 space-y-1">
                    <FormField
                      inputType="date"
                      labelName="visit_date"
                      labelPrompt="Visit Date"
                      labelStyles="whitespace-nowrap w-[10rem] lg:w-auto"
                      className="grid gap-1"
                      inputStyles="w-2/3"
                      defaultValue={""}
                      onBlur={(event) => setVisitDate((event.target as HTMLInputElement).value)}
                    />
                  </div>
                  <div id="source" className="flex-grow-2 space-y-3">
                    <Dropdown
                      labelName="source"
                      labelPrompt="Source"
                      labelStyles="w-[8rem]"
                      datalist={ENUM_COGNITIVE_SOURCE}
                      className="grid gap-1"
                      defaultValue={""}
                      onChange={changeHandler}
                    />
                  </div>
                  <div id="comment" className="flex-grow-3 space-y-1">
                    <FormField
                      inputType="text"
                      labelName="comment"
                      labelPrompt="Comment"
                      className="grid gap-1"
                      defaultValue={""}
                      onBlur={(event) => setComment((event.target as HTMLInputElement).value)}
                    />
                  </div>
                  <div className="flex-grow-3 space-y-1">
                    <p>Adrc Row:</p>
                    <input
                      type="checkbox"
                      className="w-6 h-6"
                      checked={adrcVal}
                      onChange={(e) => setAdrcVal((e.target as HTMLInputElement).checked)}
                    />
                  </div>

                </div>
          
                {/* ... your existing code for form fields ... */}
          
                <div className="flex flex-col gap-5">
                  <div className="flex flex-row justify-center gap-20">
                    <h3 className="pr-10">Date</h3>
                    <h3 className="pl-5">Value</h3>
                    <h3 className="px-20"></h3>
                  </div>
          
                  {formFields.map((field) => (
                    <div key={field.labelName} className="flex flex-row gap-5">
                      <FormField
                        inputType="date"
                        labelName={field.labelName}
                        labelPrompt={field.labelName}
                        labelStyles="w-[12rem]"
                        defaultValue={""}
                        onBlur={(event) => {
                            handleDateChange((event.target as HTMLInputElement).value, field.labelName)
                          
                        }}
                      />
                      
                      {field.labelName === "Subjective Complaint" || field.labelName === "Clinical Impression" ? (
                        <Dropdown
                          labelName=""
                          labelPrompt=""
                          labelStyles="w-[0rem]"
                          datalist={field.labelName === "Clinical Impression" ? (ENUM_COGNITIVE_CLINICAL_IMPRESSION) : (ENUM_YES_NO)}
                          defaultValue={""}
                          inputStyles="w-[10rem] text-clip overflow-hidden"
                          onChange={changeHandler}
                        />
                      ) : (
                        <FormField
                          inputType="text"
                          labelName=""
                          labelPrompt=""
                          labelStyles="w-[0rem]"
                          defaultValue={""}
                          onBlur={(event) => {
                            let updatedLabelName = field.labelName;
                              if (field.labelName === "Logical Memory") {
                                updatedLabelName = "immed_1";
                              } else if (field.labelName === "Craft Story") {
                                updatedLabelName = "immed_2";
                              }
                            handleFormFieldChange(updatedLabelName, getDateForLabel(updatedLabelName), (event.target as HTMLInputElement).value)}}
                        />
                      )}

                      {field.thirdfield === true ? (
                        <FormField
                          inputType="text"
                          labelName=""
                          labelPrompt=""
                          labelStyles="w-[0rem]" 
                          defaultValue={""}
                          onBlur={(event) => {
                            let updatedLabelName = field.labelName;
                            if (field.labelName === "Logical Memory") {
                              updatedLabelName = "delay_1";
                            } else if (field.labelName === "Craft Story") {
                              updatedLabelName = "delay_2";
                            }
                            handleFormFieldChange(updatedLabelName, getDateForLabel(updatedLabelName), (event.target as HTMLInputElement).value);
                          }}
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
          
                <h3 className="left-0">NOTE: Data will automatically be added into row by date</h3>
                <button className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={handleSave}> SUBMIT </button>

              </div>
            </div>
          );
  }