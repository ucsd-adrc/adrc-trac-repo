'use client'
import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";


export function SubjectInfoButton({ onClick, showPopup, state}: { onClick: () => void, showPopup:boolean, state: string }) {
  return <button className={"btn btn-padding " + (state === "Subject" && showPopup ? "bg-sky-200" : "")} onClick={onClick}> Subject </button>;
}

export function InformantInfoButton({ onClick, showPopup, state}: { onClick: () => void, showPopup: boolean, state: string }) {
  return <button className={"btn btn-padding " + (state === "Informant" ? "bg-orange-200" : "")} onClick={onClick}> Informant </button>;
}

export function KinInfoButton({ onClick, showPopup, state}: { onClick: () => void, showPopup: boolean, state: string }) {
  return <button className={"btn btn-padding " + (state === "Kin" ? "bg-purple-200" : "")} onClick={onClick}> Next of Kin </button>;
}

export function Congitive() {
  const [showPopup, setShowPopup] = useState(false);
  const [state, setState] = useState("Subject");


  const togglePopup = (state: string) => {
      setShowPopup(!showPopup);
      setState(state);
      //testing
      
    };

  return (
    <div className="p-20 space-y-5">
      <div className="flex space-x-5">
        <div>
          <SubjectInfoButton onClick={() => togglePopup("Subject")} showPopup={showPopup} state={state} />
          {showPopup && state === "Subject" && <PopupWindow togglePopup={() => togglePopup("Subject")} state={state} />}
        </div>
        <div>
          <InformantInfoButton onClick={() => togglePopup("Informant")} showPopup={showPopup} state={state}/>
          {showPopup && state === "Informant" && <PopupWindow togglePopup={() => togglePopup("Informant")} state={state} />}
        </div>
        <div>
          <KinInfoButton onClick={() => togglePopup("Kin")} showPopup={showPopup} state={state} />
          {showPopup && state === "Kin" && <PopupWindow togglePopup={() => togglePopup("Kin")} state={state} />}
        </div>
      </div>
    </div>
  );
}



export function PopupWindow({ togglePopup, state, changeHandler }: { 
  togglePopup: () => void , 
  state: string,
  changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  }) {
    let color = "bg-sky-200"
    if (state === "Informant"){
      color = "bg-orange-200"
    } else if (state === "Kin"){
      color = "bg-purple-200"
    }
    console.log(state, color)
    return (
      <div className= "top-0 left-0 w-full h-full flex justify-center items-center z-50">
        <div className= {"w-fit flex flex-col items-center rounded-md p-4 space-y-5 " + color}>

          <div id="first_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="contact"
              labelPrompt="Contact Type"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
            />
            {state === "Subject" ? (
              <FormField
                inputType="checkbox"
                labelName="live_alone"
                labelPrompt="Live Alone?"
                onChange={changeHandler}
                inputStyles="w-fit"
              />
            ) : (
              <div className="flex flex-row space-x-3 w-full">
                <Dropdown
                  labelName={"relationship"}
                  labelPrompt={"Relationship"}
                  defaultValue={"Unknown"}
                  onChange={changeHandler}
                  inputStyles="w-full text-clip overflow-hidden"
                />
                <FormField
                  inputType="text"
                  labelName="duration"
                  labelPrompt="Duration"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="w-10"
                  labelStyles="w-[5rem]"
                />
              </div>
            )}
            
          </div>
    
          <div id="second_row" className="flex flex-row space-x-7 w-full">
            <Dropdown
              labelName={"adrc_mail"}
              labelPrompt={"Send ADRC Mail Here"}
              defaultValue={"Unknown"}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />

            {(state === "Informant" || state === "Kin") ? (
              <FormField
                inputType="checkbox"
                labelName="live_with_subject"
                labelPrompt="Check If Living With Subject"
                onChange={changeHandler}
                inputStyles="w-fit"
              />
            ) : null}

          </div>

          <div id="third _row" className="flex flex-row space-x-3 w-full">
            <Dropdown
              labelName={"contact_schedule"}
              labelPrompt={"Contact This Person For Scheduling?"}
              defaultValue={"Unknown"}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />
            {(state === "Informant" || state === "Kin") ? (
              <FormField
                inputType="checkbox"
                labelName="auto_copy"
                labelPrompt="Autocopy Contact"
                onChange={changeHandler}
                inputStyles="w-fit"
              />
            ) : null}
          </div>

          <div id="forth_row" className="flex flex-row space-x-3 w-full">
            <Dropdown
              labelName={"residence"}
              labelPrompt={"Type of Residence"}
              defaultValue={"Unknown"}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />
          </div>

          <div id="fith_row" className="flex flex-row space-x-3 w-full">
            <FormField
            inputType="text"
            labelName="saluation"
            labelPrompt="Saluation"
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            inputStyles="w-fit"
            labelStyles="w-[7rem]"
            />
          </div>

          <div id="sixth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="saluation2"
              labelPrompt="Saluation 2"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-full"
              labelStyles="w-[7rem]"
            />
            <FormField
              inputType="checkbox"
              labelName="email_blast"
              labelPrompt="email blast OK?"
              onChange={changeHandler}
              inputStyles="w-full"
            />
          </div>

          <div id="sixth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="company"
              labelPrompt="Facility / Company"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
            />            
            <FormField
              inputType="text"
              labelName="email1"
              labelPrompt="Email 1"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
            />
          </div>

          <div id="seventh_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="street1"
              labelPrompt="Street 1"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
            />            
            <FormField
              inputType="text"
              labelName="email2"
              labelPrompt="Email 2"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
            />
          </div>

          <div id="eighth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="street2"
              labelPrompt="Street 2"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
            />            
            <FormField
              inputType="text"
              labelName="tel_home"
              labelPrompt="Tel Home"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
            />
          </div>

          <div id="nineth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="city"
              labelPrompt="City"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
            />            
            <FormField
              inputType="text"
              labelName="tel_work"
              labelPrompt="Tel Work"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
            />
          </div>

          <div id="tenth_row" className="flex flex-row space-x-3 w-full">
            <Dropdown
              labelName={"state"}
              labelPrompt={"State"}
              defaultValue={"Unknown"}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
              labelStyles="w-[7rem]"
            />
            <FormField
              inputType="number"
              labelName="zip"
              labelPrompt="Zip"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-12"
              labelStyles="w-[2rem]"
            />            
            <FormField
              inputType="text"
              labelName="tel_mobile"
              labelPrompt="Tel Mobile"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
            />
            <Dropdown
              labelName={"phone_pref"}
              labelPrompt={"Preferred Phone:"}
              defaultValue={"Unknown"}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />
          </div>

          <div id="eleventh_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="comment"
              labelPrompt="Comment"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
            />            
            <FormField
              inputType="text"
              labelName="other_tel"
              labelPrompt="Other Tel"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
            />
          </div>


          <button className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={togglePopup}> CLOSE </button>
        </div>
      </div>
  );
}



