import { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { ValueOf } from "next/dist/shared/lib/constants";
import { ENDPOINTS } from "@/app/constants";
import { parseEvent } from "@/lib/functions"
import React from "react";
import { list } from "postcss";

export function PopUp ({ 
    togglePopup, 
    setLocalData,
    endpoint,
    defaultData,
    subjectID = 0, 
    component,
    componentParams
  } : { 
    togglePopup: (show: boolean) => void
    setLocalData: (newRow: any) => void
    endpoint?: ValueOf<typeof ENDPOINTS>
    defaultData?: any
    subjectID?: number
    component?: React.FC<any>
    componentParams?: any
  }) {

  type RData = typeof defaultData

  const [newRow, setNewRow] = useState<RData>({...defaultData, subject_id: subjectID})

  function withRangeCheck(range: [number, number]): (
    changeHandler: (event: React.ChangeEvent<HTMLInputElement>) => void
  ) => (event: React.ChangeEvent<HTMLInputElement>) => void {
    return (changeHandler) => (event) => {
      const value = Number(event.target.value);
      if (value >= range[0] && value <= range[1]) {
        changeHandler(event);
      }
    };
  }
  
  // changeHandler with rangecheck
  const changeHandler = withRangeCheck([0, 30])((
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent
  ) => {
    const [fieldname, newVal] = parseEvent(newRow, event) as [keyof RData, RData[keyof RData]]
    console.log(fieldname, newVal)
    if (!fieldname) {
      return
    }
  
    // use spread operator to deep copy, modifying the changed field
    const newData = {
      ...newRow,
      [fieldname]: newVal,
    }
  
    setNewRow(newData)
  });
  
  

  const handleSave = () => {
    // Call the updateData function passed down from the parent component
    setLocalData(newRow);
  
    const request = new Request(`${endpoint}/${newRow.id !== 0 ? newRow.id : ''}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newRow)
    })

    // push changes to db using passed in endpoint's PATCH handler
    fetch(request)
      .catch(err => console.error(err))
      .then(res => {
        if (!res?.ok) {
          console.error(`${res?.status ?? 'NO STATUS'} ${res?.statusText ?? 'NO STATUS TEXT'} - failed ${request.method} request [${request.body}]`)
        } else {
          console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`)
        }
      })

    // Close the popup 
    togglePopup(false);
  };
  const cancel = () => {
    // Close the popup 
    togglePopup(false);
  };
    

  return (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
      <div className="bg-[#DCD2B4] w-fit flex flex-col items-center rounded-md p-4 space-y-5">
        <button title="close" className="text-black rounded-3xl self-end" onClick={cancel}> <XMarkIcon className="h-8" /> </button>
        <h2>Enter data for visit and push SUBMIT </h2>

        {component == null ?
          <div>
            <h4> *Customized Component Here* </h4>
          </div>
        : 
        React.createElement(component, {changeHandler, newRow, ...componentParams})}
        
        <h3 className="left-0">NOTE: Data will automatically be added into row by date</h3>
        <button title="close" className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={handleSave}> SUBMIT </button>
      </div>
    </div>
  );
  }