'use client'
import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { CHECK_OPTIONS_CONTACTS_LIVE_ALONE_MAP, CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP, CHECK_OPTIONS_CONTACTS_AUTOCOPY_MAP } from "@/app/constants";
import { ContactsData } from "./page";



export function SubjectInfoButton({ onClick }: { onClick: () => void }) {
  return <button className="btn btn-padding" onClick={onClick}> Subject </button>;
}

export function InformantInfoButton({ onClick }: { onClick: () => void }) {
  return <button className="btn btn-padding" onClick={onClick}> Informant </button>;
}

export function KinInfoButton({ onClick }: { onClick: () => void }) {
  return <button className="btn btn-padding" onClick={onClick}> Next of Kin </button>;
}

export function Contacts() {
  const [showPopup, setShowPopup] = useState(false);
  const [state, setState] = useState("Subject");

  const togglePopup = (state: string) => {
      if (state === "Close"){
        setShowPopup(false);
      } else {
        setShowPopup(true);
      }
      setState(state);
    };

  return (
    <div className="p-20 space-y-5">
      <div className="flex space-x-5">
        <div>
          <SubjectInfoButton onClick={() => togglePopup("Subject")} />
        </div>
        <div>
          <InformantInfoButton onClick={() => togglePopup("Informant")} />
        </div>
        <div>
          <KinInfoButton onClick={() => togglePopup("Kin")} />
        </div>
      </div>
      {showPopup && state && <PopupWindow togglePopup={() => togglePopup("Close")} state={state} contactsData={{
            subject_contact_live_alone: false,
            subject_contact_email_blast: false,
            subject_contact_autocopy: false,
      }} />}
    </div>
  );
}



export function PopupWindow({ contactsData, togglePopup, state, changeHandler }: { 
  contactsData: ContactsData,
  togglePopup: (state: string) => void , 
  state: string,
  changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void, 
  }) {
    let color = "bg-sky-200"
    if (state === "Informant"){
      color = "bg-orange-200"
    } else if (state === "Kin"){
      color = "bg-purple-200"
    }
    // fixed top-0 left-0 w-1/2 h-full z-50 overflow-y-auto
    return (
      <div className= "w-full h-full flex">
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
                labelPrompt=""
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_LIVE_ALONE_MAP({
                  subject_contact_live_alone: contactsData.subject_contact_live_alone,
                })}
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
                labelPrompt=""
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_LIVE_ALONE_MAP({
                  subject_contact_live_alone: contactsData.subject_contact_live_alone,
                })}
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
                labelPrompt=""
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_AUTOCOPY_MAP({
                  subject_contact_autocopy: contactsData.subject_contact_autocopy,
                })}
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
              labelPrompt=""
              checkOptionsMap={CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP({
                subject_contact_email_blast: contactsData.subject_contact_email_blast,
              })}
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


          <button className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={() => togglePopup("Close")}> CLOSE </button>
        </div>
      </div>
  );
}


