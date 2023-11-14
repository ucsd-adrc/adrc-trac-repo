'use client'
import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";


export function AddRowButton({ onClick }: { onClick: () => void }) {
    return <button className="btn btn-padding self-end" onClick={onClick}> Add a new row </button>;
  }

export function Congitive(){
    const [showPopup, setShowPopup] = useState(false);

    const togglePopup = () => {
        setShowPopup(!showPopup);
      };

      return (
        <div>
          <AddRowButton onClick={togglePopup} />
          {showPopup && <PopupWindow togglePopup={togglePopup} />}
        </div>
      );
    }

export function PopupWindow({ togglePopup, changeHandler }: { 
    togglePopup: () => void , 
    changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
    }) {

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

                <div id="frameRow" className="flex flex-row space-x-1 w-full">
                    <div id="visit-date" className="flex-grow-3 space-y-1">
                        <FormField
                            inputType="date"
                            labelName="visit_date"
                            labelPrompt= "Visit Date"
                            labelStyles="whitespace-nowrap w-[10rem] lg:w-auto"
                            className="grid gap-1"
                            inputStyles="w-2/3"
                            onBlur={changeHandler}
                            onChange={changeHandler}
                            onKeyDown={changeHandler}
                        />
                    </div>
                    <div id="source" className="flex-grow-2 space-y-1">
                        <FormField
                        inputType="text"
                        labelName="source"
                        labelPrompt="Source"
                        className="grid gap-1"
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
                        inputStyles="w-fit"
                        />
                    </div>
                    <div id="comnent" className="flex-grow-3 space-y-1">
                        <FormField
                        inputType="text"
                        labelName="comment"
                        labelPrompt="Comment"
                        className="grid gap-1"
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
                        inputStyles="w-fit"
                        />
                    </div>
                </div>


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
                                    onBlur={changeHandler}
                                    onKeyDown={changeHandler}
                            />
                            <FormField
                                    inputType="text"
                                    labelName=""
                                    labelPrompt=""
                                    labelStyles="w-[0rem]"
                                    onBlur={changeHandler}
                                    onKeyDown={changeHandler}
                            />
                            {field.thirdfield == true ? (
                                <FormField
                                    inputType="text"
                                    labelName=""
                                    labelPrompt=""
                                    labelStyles="w-[0rem]"
                                    onBlur={changeHandler}
                                    onKeyDown={changeHandler}
                                />
                            ) : null}
                        </div>
                    ))}       
                </div>

                <h3 className="left-0">NOTE: will automatically be added into row by date</h3>
                <button className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={togglePopup}> SUBMIT </button>

            </div>
        </div>
    );
  }