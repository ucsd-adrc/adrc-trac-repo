import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import { XMarkIcon } from "@heroicons/react/24/solid";

export function PopupWindow({ togglePopup, changeHandler, updateData, Array_size }: { 
  togglePopup: () => void, 
  changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  updateData: (
    dataArray: { labelName: string; value: any }[],
    dateArray: string,
    source: string,
    edit: boolean,
    sizeArray: number,
    setAdrc: boolean,
    comment: string
    ) => void,
   Array_size: number  
  }) {

    const [visitDate, setVisitDate] = useState<string>("");
    const [source, setSource] = useState<string>("");
    const [comment, setComment] = useState<string>("");
    const [adrcVal, setAdrcVal] = useState<boolean>(false);
    
    const [formData, setFormData] = useState<{ labelName: string; value: any }[]>([]);

    useEffect(() => {
      console.log(formData);
    }, [formData]);

    const handleFormFieldChange = (labelName: string, value: string) => {
      const field = formFields.find((f) => f.labelName === labelName);
      // Check if the labelName already exists in formData
      const existingIndex = formData.findIndex((item) => item.labelName === labelName);

      console.log("field is: " + field);
      console.log("existing index is: " + existingIndex);
    
      if (existingIndex !== -1) {
        // If the labelName exists, update the value
        const updatedFormData = [...formData];
        updatedFormData[existingIndex] = { labelName, value };
        setFormData(updatedFormData);
      } else {
        // If the labelName doesn't exist, add a new entry
        //setFormData((prevFormData) => [...prevFormData, { labelName, date,  value }]);
        const newValue = field?.thirdfield ? { value } : value;
        setFormData((prevFormData) => [...prevFormData, { labelName, value: newValue }]);
      }
    };

    const getDateForLabel = (labelName: string): string  => {
      // return dates[labelName];
      return ""
    };

    const handleSave = () => {
      // Call the updateData function passed down from the parent component
      updateData(formData, visitDate, source, false, Array_size, adrcVal, comment);
  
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
        backendName: "subjective_complaint",
        dateName: "subjective_complaint_date", 
        thirdfield: false,
      },
      {
        labelName: "Clinical Impression",
        backendName: "neuro_dx",
        dateName: "neuro_date", 
        thirdfield: false,
      },
      {
        labelName: "MOCA",
        backendName: "moca",
        dateName: "moca_date", 
        thirdfield: false,
      },
      {
        labelName: "MMSE",
        backendName: "mmse",
        dateName: "mmse_date", 
        thirdfield: false,
      },
      {
        labelName: "DRS",
        backendName: "drs",
        dateName: "drs_date", 
        thirdfield: false,
      },
      {
        labelName: "CDR Global",
        backendName: "cdr_glob",
        dateName: "cdr_date", 
        thirdfield: false,
      },
      {
        labelName: "Logical Memory",
        backendName: "",
        dateName: "lm_date", 
        thirdfield: true,
      },           
      {
        labelName: "Craft Story",
        backendName: "",
        dateName: "cs_date", 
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
                onBlur={(event) => setVisitDate((event.target as HTMLInputElement).value)}
              />
            </div>
            <div id="source" className="flex-grow-2 space-y-1">
              <FormField
                inputType="text"
                labelName="source"
                labelPrompt="Source"
                className="grid gap-1"
                onBlur={(event) => setSource((event.target as HTMLInputElement).value)}
              />
            </div>
            <div id="comment" className="flex-grow-3 space-y-1">
              <FormField
                inputType="text"
                labelName="comment"
                labelPrompt="Comment"
                className="grid gap-1"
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
                  onBlur={(event) => {
                    handleFormFieldChange(field.dateName, (event.target as HTMLInputElement).value)
                  }}
                />
                <FormField
                  inputType="text"
                  labelName=""
                  labelPrompt=""
                  labelStyles="w-[0rem]"
                  onBlur={(event) => {
                    let updatedLabelName = field.backendName;
                    if (field.labelName === "Logical Memory") {
                      updatedLabelName = "lm_immediate_recall";
                    } else if (field.labelName === "Craft Story") {
                      updatedLabelName = "cs_immediate_recall";
                    }
                    handleFormFieldChange(updatedLabelName, (event.target as HTMLInputElement).value)
                  }}
                />
                {field.thirdfield === true ? (
                  <FormField
                    inputType="text"
                    labelName=""
                    labelPrompt=""
                    labelStyles="w-[0rem]" 
                    onBlur={(event) => {
                      let updatedLabelName = field.backendName;
                      if (field.labelName === "Logical Memory") {
                        updatedLabelName = "lm_delayed_recall";
                      } else if (field.labelName === "Craft Story") {
                        updatedLabelName = "cs_delayed_recall";
                      }
                      handleFormFieldChange(updatedLabelName, (event.target as HTMLInputElement).value);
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