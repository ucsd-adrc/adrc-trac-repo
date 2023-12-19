'use client'
import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { ENDPOINTS, SubjectData, ContactsData, DefaultContactsData } from "@/app/constants";
import { ENUM_STATES_ABBREV, ENUM_YES_NO, ENUM_COMBO_YES_NO_UNKNOWN, ENUM_CONTACT_PREF_PHONE, 
        ENUM_CONTACT_RELATIONSHIP, ENUM_CONTACT_FACILITY_TYPE} from "@/app/constants";
import { getContactsData } from "./(contacts)/page";

export function SubjectInfoButton({ onClick }: { onClick: () => void }) {
  return <button className="btn btn-padding" onClick={onClick}> Subject </button>;
}

export function InformantInfoButton({ onClick }: { onClick: () => void }) {
  return <button className="btn btn-padding" onClick={onClick}> Informant </button>;
}

export function KinInfoButton({ onClick }: { onClick: () => void }) {
  return <button className="btn btn-padding" onClick={onClick}> Next of Kin </button>;
}

export function Contacts({
    subjectData,
    contactsList
  }: {
    subjectData?: SubjectData,
    contactsList?: ContactsData[]
  }) {
    subjectData = subjectData!
    contactsList = contactsList!

    const [showPopup, setShowPopup] = useState(false);
    const [state, setState] = useState("Subject");
    const [currContacts, setContacts] = useState<ContactsData>(DefaultContactsData)

    useEffect(() => {
      (async () => {
        const contacts = subjectData?.id ? await getContactsData(subjectData.id) : await getContactsData(0)
  
        // convert from JSON results --> table data
        setContacts(contacts[0])
      })()
    }, [subjectData.id])
            
    const togglePopup = (state: string) => {
        setShowPopup(!showPopup);
        setState(state);
        
      };

    const changeHandler = (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
      // require "Enter" if Keyboard event
      if (event.type === 'keydown' && (event as React.KeyboardEvent).key !== 'Enter') {
          return
      }

      // require "ctrl+Enter" for textarea elements
      if (event.type === 'keydown' && (event.target as HTMLInputElement).type === 'textarea' && !(event as React.KeyboardEvent).ctrlKey) {
          return
      }

      // otherwise, trigger on any Focus (blur) event
      const { name, value, checked, type } = (event.target as HTMLInputElement)
      const fieldname = (name as keyof ContactsData)
      const newVal = (() => {
        switch (type) {
        case 'checkbox':
            return checked
        case 'select-one':
            return String(value)
        case 'number':
        case 'radio':
            return Number(value)
        default:
            return value
        }
      })()
      
      setContacts(((subject: ContactsData) => {
        // use spread operator to deep copy, modifying the changed field
        const newContacts = {
        ...subject,
        [fieldname]: newVal,
        }
        console.log(fieldname);
        console.log(newVal);
        console.log(currContacts.subject_id)

        // push changes to db using subject endpoint's PATCH handler
        fetch(`${ENDPOINTS.contacts}/${currContacts.subject_id}`,
        {
            method: "PATCH",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify({ [fieldname]: newVal })
        }
        )
        .catch(err => console.log(err))
        .then(res => res?.ok ? console.log(`${res?.status} ${res?.statusText} - patched [${fieldname}]: ${newVal}`) : {})

        // map to subject w/ changes to field + generated initials
        return newContacts
      })(currContacts)) 
    }

  return (
    <div className="p-20 space-y-5">
      <div className="flex space-x-5">
        <div>
          <SubjectInfoButton onClick={() => togglePopup("Subject")} />
          {showPopup && state === "Subject" && <PopupWindow togglePopup={() => togglePopup("Subject")} state={state} changeHandler={changeHandler} currContacts={currContacts}/>}
        </div>
        <div>
          <InformantInfoButton onClick={() => togglePopup("Informant")} />
          {showPopup && state === "Informant" && <PopupWindow togglePopup={() => togglePopup("Informant")} state={state} changeHandler={changeHandler} currContacts={currContacts}/>}
        </div>
        <div>
          <KinInfoButton onClick={() => togglePopup("Next of Kin")} />
          {showPopup && state === "Next of Kin" && <PopupWindow togglePopup={() => togglePopup("Next of Kin")} state={state} changeHandler={changeHandler} currContacts={currContacts}/>}
        </div>
      </div>
    </div>
  );
}



export function PopupWindow({ togglePopup, state, changeHandler, currContacts }: { 
  togglePopup: () => void , 
  state: string,
  changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void,
  currContacts: ContactsData
  }) {
    let color = "bg-sky-200"
    if (state === "Informant"){
      color = "bg-orange-200"
    } else if (state === "Kin"){
      color = "bg-purple-200"
    }
    //console.log(state, color)

    useEffect(() => {
      console.log(currContacts)
    }, [currContacts.subject_id])

    return (
      <div className= "top-0 left-0 w-full h-full flex justify-center items-center z-50">
        <div className= {"w-fit flex flex-col items-center rounded-md p-4 space-y-5 " + color}>

          <div id="first_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="contact_type"
              labelPrompt="Contact Type"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              defaultValue={state}
            />
            {state === "Subject" ? (
              <FormField
                inputType="checkbox"
                labelName="live_alone"
                labelPrompt="Live Alone?"
                //onChange={changeHandler}
                inputStyles="w-fit"
                checkOptionsMap={{"live_alone": {label: "", checked: false}}}
              />
            ) : (
              <div className="flex flex-row space-x-3 w-full">
                <Dropdown
                  labelName={"relationship_with_subject"}
                  labelPrompt={"Relationship"}
                  defaultValue={currContacts["relationship_with_subject"]}
                  datalist={ENUM_CONTACT_RELATIONSHIP}
                  onChange={changeHandler}
                  inputStyles="w-full text-clip overflow-hidden"
                />
                <FormField
                  inputType="text"
                  labelName="duration"
                  labelPrompt="Duration"
                  //onBlur={changeHandler}
                  //onKeyDown={changeHandler}
                  inputStyles="w-10"
                  labelStyles="w-[5rem]"
                  //defaultValue={currContacts["relationship_duration"]}
                />
              </div>
            )}
            
          </div>
    
          <div id="second_row" className="flex flex-row space-x-7 w-full">
            <Dropdown
              labelName={"mailing_address"}
              labelPrompt={"Send ADRC Mail Here"}
              defaultValue={currContacts["mailing_address"]}
              datalist={ENUM_YES_NO}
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
                checkOptionsMap={{"live_with_subject": {label: "", checked: currContacts["live_with_subject"]}}}
              />
            ) : null}

          </div>

          <div id="third _row" className="flex flex-row space-x-3 w-full">
            <Dropdown
              labelName={"contact_for_scheduling"}
              labelPrompt={"Contact This Person For Scheduling?"}
              defaultValue={currContacts["contact_for_scheduling"]}
              datalist={ENUM_COMBO_YES_NO_UNKNOWN}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />
            {(state === "Informant" || state === "Kin") ? (
              <FormField
                inputType="checkbox"
                labelName="autopsy_contact"
                labelPrompt="Autopsy Contact"
                onChange={changeHandler}
                inputStyles="w-fit"
                checkOptionsMap={{"autopsy_contact": {label: "", checked: currContacts["autopsy_contact"]}}}
              />
            ) : null}
          </div>

          <div id="forth_row" className="flex flex-row space-x-3 w-full">
            <Dropdown
              labelName={"residence"}
              labelPrompt={"Type of Residence"}
              //defaultValue={currContacts["facility_type"]}
              datalist={ENUM_CONTACT_FACILITY_TYPE}
              //onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />
          </div>

          <div id="fith_row" className="flex flex-row space-x-3 w-full">
            <FormField
            inputType="text"
            labelName="salutation"
            labelPrompt="Salutation"
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            inputStyles="w-fit"
            labelStyles="w-[7rem]"
            defaultValue={currContacts["salutation"]}
            />
          </div>

          <div id="sixth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="salutation_2"
              labelPrompt="Salutation 2"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-full"
              labelStyles="w-[7rem]"
              defaultValue={currContacts["salutation_2"]}
            />
            <FormField
              inputType="checkbox"
              labelName="include_in_email_blasts"
              labelPrompt="email blast OK?"
              onChange={changeHandler}
              inputStyles="w-full"
              checkOptionsMap={{"include_in_email_blasts": {label: "", checked: currContacts["include_in_email_blasts"]}}}
            />
          </div>

          <div id="sixth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="company"
              labelPrompt="Facility / Company"
              //onBlur={changeHandler}
              //onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
              //defaultValue={currContacts["organization_company"]}
            />            
            <FormField
              inputType="text"
              labelName="email_primary"
              labelPrompt="Email 1"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
              defaultValue={currContacts["email_primary"]}
            />
          </div>

          <div id="seventh_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="address_street1"
              labelPrompt="Street 1"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
              defaultValue={currContacts["address_street1"]}
            />            
            <FormField
              inputType="text"
              labelName="email_secondary"
              labelPrompt="Email 2"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
              defaultValue={currContacts["email_secondary"]}
            />
          </div>

          <div id="eighth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="address_street2"
              labelPrompt="Street 2"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
              defaultValue={currContacts["address_street2"]}
            />            
            <FormField
              inputType="text"
              labelName="tel_home"
              labelPrompt="Tel Home"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
              defaultValue={currContacts["tel_home"]}
            />
          </div>

          <div id="nineth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="address_city"
              labelPrompt="City"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
              defaultValue={currContacts["address_city"]}
            />            
            <FormField
              inputType="text"
              labelName="tel_work"
              labelPrompt="Tel Work"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
              defaultValue={currContacts["tel_work"]}
            />
          </div>

          <div id="tenth_row" className="flex flex-row space-x-3 w-full">
            <Dropdown
              labelName={"address_state"}
              labelPrompt={"State"}
              defaultValue={currContacts["address_state"]}
              datalist={ENUM_STATES_ABBREV}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
              labelStyles="w-[7rem]"
            />
            <FormField
              inputType="number"
              labelName="address_zip"
              labelPrompt="Zip"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-12"
              labelStyles="w-[2rem]"
              defaultValue={currContacts["address_zip"]}
            />            
            <FormField
              inputType="text"
              labelName="tel_mobile"
              labelPrompt="Tel Mobile"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
              defaultValue={currContacts["tel_mobile"]}
            />
            <Dropdown
              labelName={"preferred_phone"}
              labelPrompt={"Preferred Phone:"}
              defaultValue={currContacts["preferred_phone"]}
              datalist={ENUM_CONTACT_PREF_PHONE}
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
              defaultValue={currContacts["comment"]}
            />            
            <FormField
              inputType="text"
              labelName="tel_other"
              labelPrompt="Other Tel"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
              defaultValue={currContacts["tel_other"]}
            />
          </div>


          <button className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6" onClick={togglePopup}> CLOSE </button>
        </div>
      </div>
  );
}


