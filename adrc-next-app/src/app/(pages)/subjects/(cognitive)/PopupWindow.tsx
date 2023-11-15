import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";

type SubjReferredData = {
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

export function PopupWindow({ togglePopup, changeHandler, updateData }: { 
    togglePopup: () => void , 
    changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
    updateData: (newData: SubjReferredData) => void;
    }) {


        const [visitDate, setVisitDate] = useState<string>("");
        const [source, setSource] = useState<string>("");
        const [comment, setComment] = useState<string>("");
        
        const [subjectiveComplaint, setSubjectiveComplaint] = useState<string>("");
        const [clinicalImpression, setClinicalImpression] = useState<string>("");
        const [moca, setMoca] = useState<string>("");
        const [mmse, setMmse] = useState<string>("");
        const [drs, setDrs] = useState<string>("");
        const [cdr, setCdr] = useState<string>("");
        const [logicalMemory, setLogicalMemory] = useState<string>("");
        const [craftStory, setCraftStory] = useState<string>("");
        
        const stateVariables: Record<string, [string, React.Dispatch<React.SetStateAction<string>>]> = {
          'Sujective Complaint': [subjectiveComplaint, setSubjectiveComplaint],
          'Clinical Impressing': [clinicalImpression, setClinicalImpression],
          'MOCA': [moca, setMoca],
          'MMSE': [mmse, setMmse],
          'DRS': [drs, setDrs],
          'CDR Global': [cdr, setCdr],
          'Logical Memory': [logicalMemory, setLogicalMemory],
          'Craft Story': [craftStory, setCraftStory],
         
        };
      
        const handleSave = () => {
          // Use the form field values if they exist, otherwise use default values
          const newData: SubjReferredData = {
            ardc_visit_number: '',
            date: visitDate || "",
            mmse: mmse ? parseInt(mmse, 10) : 0,
            moca: moca ? parseInt(moca, 10) : 0,
            drs: drs ? parseInt(drs, 10) : 0,
            cdr: cdr ? parseInt(cdr, 10) : 0,
            immed_1: 0,
            delay_1: 0,
            immed_2: 0,
            delay_2: 0,
            subjective_complaint: subjectiveComplaint || "",
            clinical_impression: clinicalImpression || "",
            adrc_diagnosis: "",
            source_protocol: source || "",
            comment: comment || "",
          };
      
          // Call the updateData function passed down from the parent component
          updateData(newData);
      
          // Close the popup or perform other actions
          togglePopup();
        };
      
        
    const formFields = [
            {
              labelName: "Sujective Complaint",
              thirdfield: false,
            },
            {
              labelName: "Clinical Impressing",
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
                <h2>Enter data for visit and push SUBMIT</h2>
          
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
                  <div id="comnent" className="flex-grow-3 space-y-1">
                    <FormField
                      inputType="text"
                      labelName="comment"
                      labelPrompt="Comment"
                      className="grid gap-1"
                      onBlur={(event) => setComment((event.target as HTMLInputElement).value)}
                    />
                  </div>
                </div>
          
                {/* ... your existing code for form fields ... */}
          
                <div className="flex flex-col gap-5">
                  <div className="flex flex-row justify-center gap-20">
                    <h3 className="pr-15">Date</h3>
                    <h3 className="pr-15 pl-10">Value</h3>
                    <h3 className="px-20"></h3>
                  </div>
          
                  {formFields.map((field) => (
                    <div key={field.labelName} className="flex flex-row gap-5">
                      <FormField
                        inputType="date"
                        labelName={field.labelName}
                        labelPrompt={field.labelName}
                        labelStyles="w-[10rem]"
                        onBlur={(event) => stateVariables[field.labelName][1]((event.target as HTMLInputElement).value)}
                      />
                      <FormField
                        inputType="text"
                        labelName=""
                        labelPrompt=""
                        labelStyles="w-[0rem]"
                        onBlur={(event) => stateVariables[field.labelName][1]((event.target as HTMLInputElement).value)}
                      />
                      {field.thirdfield === true ? (
                        <FormField
                          inputType="text"
                          labelName=""
                          labelPrompt=""
                          labelStyles="w-[0rem]" 
                          onBlur={(event) => stateVariables[field.labelName][1]((event.target as HTMLInputElement).value)}
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
          
                <h3 className="left-0">NOTE: will automatically be added into row by date</h3>
                <button className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={handleSave}> SUBMIT </button>

              </div>
            </div>
          );
  }