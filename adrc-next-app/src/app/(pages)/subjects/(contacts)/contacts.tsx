"use client";
import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import {
  CHECK_OPTIONS_CONTACTS_LIVE_WITH_SUBJECT_MAP,
  CHECK_OPTIONS_CONTACTS_LIVE_ALONE_MAP,
  CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP,
  CHECK_OPTIONS_CONTACTS_AUTOPSY_MAP,
  ENUM_CONTACTS_SALUTATION,
  CHECK_OPTIONS_CONTACTS_PHONE_PRIMARY_MOBILE,
  CHECK_OPTIONS_CONTACTS_PHONE_ALT_MOBILE,
} from "@/app/constants";
import { ENDPOINTS } from "@/app/constants";
import {
  ENUM_STATES_ABBREV,
  ENUM_YES_NO,
  ENUM_COMBO_YES_NO_UNKNOWN,
  ENUM_CONTACT_PREF_PHONE,
  ENUM_CONTACT_RELATIONSHIP,
  ENUM_CONTACT_FACILITY_TYPE,
} from "@/app/constants";
import { DefaultContactsData, ContactsData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useChangeHandler } from "@/lib/hooks";

export function SubjectInfoButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="btn btn-padding" onClick={onClick}>
      {" "}
      Subject{" "}
    </button>
  );
}

export function InformantInfoButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="btn btn-padding" onClick={onClick}>
      {" "}
      Informant{" "}
    </button>
  );
}

export function KinInfoButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="btn btn-padding" onClick={onClick}>
      {" "}
      Autopsy Contact{" "}
    </button>
  );
}

export function Contacts({ subjectID }: { subjectID: number }) {
  const togglePopup = (state: string) => {
    if (state === "Close") {
      setShowPopup(false);
    } else {
      setShowPopup(true);
      setContactType(state);
    }
    setReload(false);
  };
  const [showPopup, setShowPopup] = useState(true);
  const [contactType, setContactType] = useState("Subject");
  const [reload, setReload] = useState(true);

  const [contactsData, setContactsData, changeHandler] =
    useChangeHandler<ContactsData>(DefaultContactsData, ENDPOINTS.contacts);

  useEffect(() => {
    (async () => {
      const contactsInfo = await getDataByID(subjectID, ENDPOINTS.contacts, {
        ...DefaultContactsData,
        subject_id: subjectID,
      });

      let changed = false;
      contactsInfo.forEach((contact) => {
        if (contact.contact_type == contactType) {
          setContactsData(contact);
          changed = true;
        }
      });

      if (!changed && contactType != "Close") {
        setContactsData({
          ...DefaultContactsData,
          subject_id: subjectID,
          contact_type: contactType,
        });
      }

      if (reload == false) {
        setReload(true);
      }
    })();
  }, [setContactsData, subjectID, reload]);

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
          <KinInfoButton onClick={() => togglePopup("Next of Kin")} />
        </div>
      </div>
      {showPopup && contactType && (
        <PopupWindow
          SetReload={setReload}
          subjectID={subjectID}
          reload={reload}
          togglePopup={togglePopup}
          state={contactType}
          currContacts={contactsData}
          changeHandler={changeHandler}
        />
      )}
    </div>
  );
}

export function PopupWindow({
  SetReload,
  subjectID,
  reload,
  currContacts,
  togglePopup,
  state,
  changeHandler,
}: {
  SetReload: (rload: boolean) => void;
  subjectID: number;
  reload: boolean;
  currContacts: ContactsData;
  togglePopup: (state: string) => void;
  state: string;
  changeHandler?: (
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent
  ) => void;
}) {
  useEffect(() => {
    (async () => {
      SetReload(false);
    })();
  }, [subjectID]);

  let color = "bg-sky-200";
  if (state === "Informant") {
    color = "bg-orange-200";
  } else if (state === "Next of Kin") {
    color = "bg-purple-200";
  }
  // fixed top-0 left-0 w-1/2 h-full z-50 overflow-y-auto
  return (
    <div className="w-full h-full flex">
      {reload ? (
        <div
          className={
            "w-fit flex flex-col items-center rounded-md p-4 space-y-5 " + color
          }
        >
          <div id="first_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="contact_type"
              labelPrompt="Contact Type"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              defaultValue={currContacts["contact_type"]}
            />
            {state === "Subject" ? (
              <FormField
                inputType="checkbox"
                labelName="live_alone"
                labelPrompt="Live Alone?"
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_LIVE_ALONE_MAP({
                  subject_contact_live_alone: currContacts.live_alone,
                })}
                onChange={changeHandler}
                inputStyles="w-fit"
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
                  labelName="relationship_duration"
                  labelPrompt="Duration"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="w-10"
                  labelStyles="w-[5rem]"
                  defaultValue={currContacts["relationship_duration"]}
                />
              </div>
            )}
          </div>
          <div id="second_row" className="flex flex-row space-x-7 w-full">
            <Dropdown
              labelName={"is_mailing_address_combo"}
              labelPrompt={"Send ADRC Mail Here"}
              defaultValue={currContacts.is_mailing_address_combo}
              datalist={ENUM_YES_NO}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />

            {state === "Informant" || state === "Next of Kin" ? (
              <FormField
                inputType="checkbox"
                labelName="live_with_subject"
                labelPrompt="Check if living with subject"
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_LIVE_WITH_SUBJECT_MAP({
                  subject_contact_live_with_subject:
                    currContacts.live_with_subject,
                })}
                onChange={changeHandler}
                inputStyles="w-fit"
              />
            ) : null}
          </div>

          <div id="third_row" className="flex flex-row space-x-3 w-full">
            <Dropdown
              labelName={"agree_contact_for_scheduling_combo"}
              labelPrompt={"Contact This Person For Scheduling?"}
              defaultValue={currContacts.agree_contact_for_scheduling_combo}
              datalist={ENUM_COMBO_YES_NO_UNKNOWN}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />
            {state === "Informant" || state === "Next of Kin" ? (
              <FormField
                inputType="checkbox"
                labelName="autopsy_contact"
                labelPrompt="Autopsy Contact"
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_AUTOPSY_MAP({
                  autopsy_contact: currContacts.autopsy_contact,
                })}
                onChange={changeHandler}
                inputStyles="w-fit"
              />
            ) : null}
          </div>

          {state === "Informant" || state === "Next of Kin" ? (
            <div
              id="name_row"
              className="flex flex-row space-x-3 w-full items-end"
            >
              <p className="w-[7rem] shrink-0"> Name </p>
              <div className="flex flex-row space-x-3 shrink-0">
                <FormField
                  inputType="text"
                  labelName="first_name"
                  labelPrompt="First"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  className="grid gap-1"
                  inputStyles="w-fit"
                  labelStyles=""
                  defaultValue={currContacts["first_name"]}
                />
                <FormField
                  inputType="text"
                  labelName="middle_name"
                  labelPrompt="Middle"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  className="grid gap-1"
                  inputStyles="w-fit"
                  labelStyles=""
                  defaultValue={currContacts["middle_name"]}
                />
              </div>
              <FormField
                inputType="text"
                labelName="last_name"
                labelPrompt="Last"
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                className="grid gap-1"
                inputStyles=""
                labelStyles=""
                defaultValue={currContacts["last_name"]}
              />
            </div>
          ) : (
            <div id="forth_row" className="flex flex-row space-x-3 w-full">
              <Dropdown
                labelName={"facility_type"}
                labelPrompt={"Type of Residence"}
                defaultValue={currContacts["facility_type"]}
                datalist={ENUM_CONTACT_FACILITY_TYPE}
                onChange={changeHandler}
                inputStyles="w-12 text-clip overflow-hidden"
              />
            </div>
          )}

          <div id="fith_row" className="flex flex-row space-x-3 w-full">
            <Dropdown
              labelName={"salutation"}
              labelPrompt={"Salutation"}
              defaultValue={currContacts["salutation"]}
              datalist={ENUM_CONTACTS_SALUTATION}
              onChange={changeHandler}
              labelStyles="w-[7rem]"
              inputStyles="w-12 text-clip overflow-hidden"
            />
          </div>

          <div id="sixth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="checkbox"
              labelName="include_in_email_blasts"
              labelPrompt="email blast OK?"
              checkOptionsMap={CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP({
                subject_contact_email_blast:
                  currContacts.include_in_email_blasts,
              })}
              onChange={changeHandler}
              inputStyles="w-full"
            />
          </div>

          <div id="sixth_row" className="flex flex-row space-x-3 w-full">
            <FormField
              inputType="text"
              labelName="organization_company"
              labelPrompt="Facility / Company"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[7rem]"
              defaultValue={currContacts["organization_company"]}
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
              labelName="phone_primary"
              labelPrompt="Phone Primary"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
              defaultValue={currContacts["phone_primary"]}
            />
            <FormField
              inputType="checkbox"
              labelName="phone_primary_mobile"
              labelPrompt="Phone Primary Mobile"
              checkOptionsMap={CHECK_OPTIONS_CONTACTS_PHONE_PRIMARY_MOBILE({
                phone_primary_mobile: currContacts.phone_primary_mobile,
              })}
              onChange={changeHandler}
              inputStyles="w-fit"
            />
          </div>

          <div id="ninth_row" className="flex flex-row space-x-3 w-full">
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
              labelName="phone_alt"
              labelPrompt="Phone Alt"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit"
              labelStyles="w-[5rem]"
              defaultValue={currContacts["phone_alt"]}
            />
            <FormField
              inputType="checkbox"
              labelName="phone_alt_mobile"
              labelPrompt="Phone Alt Mobile"
              checkOptionsMap={CHECK_OPTIONS_CONTACTS_PHONE_ALT_MOBILE({
                phone_alt_mobile: currContacts.phone_alt_mobile,
              })}
              onChange={changeHandler}
              inputStyles="w-fit"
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
          </div>

          <button
            className="bg-black text-white rounded-3xl tn btn-padding w-1/3 h-1/6"
            onClick={() => togglePopup("Close")}
          >
            {" "}
            CLOSE{" "}
          </button>
        </div>
      ) : null}
    </div>
  );
}
