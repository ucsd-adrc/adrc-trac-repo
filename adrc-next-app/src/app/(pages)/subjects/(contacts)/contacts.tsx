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

export function SubjectInfoButton({
  onClick,
  isSubjectActive,
}: {
  onClick: () => void;
  isSubjectActive: boolean;
}) {
  return (
    <button
      className={
        isSubjectActive
          ? "flex justify-center border border-black rounded-lg py-2 px-5 hover:bg-blue-200 bg-blue-200"
          : "flex justify-center border border-black rounded-lg bg-gray-100 py-2 px-5 hover:bg-blue-200"
      }
      onClick={onClick}
    >
      {" "}
      Subject{" "}
    </button>
  );
}

export function InformantInfoButton({
  onClick,
  isInformantActive,
}: {
  onClick: () => void;
  isInformantActive: boolean;
}) {
  return (
    <button
      className={
        isInformantActive
          ? "flex justify-center border border-black rounded-lg py-2 px-5 hover:bg-green-100 bg-green-100"
          : "flex justify-center border border-black rounded-lg bg-gray-100 py-2 px-5 hover:bg-green-100"
      }
      onClick={onClick}
    >
      {" "}
      Informant{" "}
    </button>
  );
}

export function KinInfoButton({
  onClick,
  isKinActive,
}: {
  onClick: () => void;
  isKinActive: boolean;
}) {
  return (
    <button
      className={
        isKinActive
          ? "flex justify-center border border-black rounded-lg py-2 px-5 hover:bg-purple-200 bg-purple-200"
          : "flex justify-center border border-black rounded-lg bg-gray-100 py-2 px-5 hover:bg-purple-200"
      }
      onClick={onClick}
    >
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
      if (state == "Subject") {
        setIsSubjectActive(true);
        setIsInformantActive(false);
        setIsKinActive(false);
      }
      if (state == "Informant") {
        setIsSubjectActive(false);
        setIsInformantActive(true);
        setIsKinActive(false);
      }
      if (state == "Next of Kin") {
        setIsSubjectActive(false);
        setIsInformantActive(false);
        setIsKinActive(true);
      }
    }
    setReload(false);
  };
  const [showPopup, setShowPopup] = useState(true);
  const [contactType, setContactType] = useState("Subject");
  const [reload, setReload] = useState(true);
  const [isSubjectActive, setIsSubjectActive] = useState(
    contactType == "Subject"
  );
  const [isInformantActive, setIsInformantActive] = useState(false);
  const [isKinActive, setIsKinActive] = useState(false);

  console.log("subject:", isSubjectActive);
  console.log("informant:", isInformantActive);
  console.log("kin:", isKinActive);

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
    <div className="my-5 space-y-5">
      <div className="flex space-x-5">
        <div>
          <SubjectInfoButton
            onClick={() => togglePopup("Subject")}
            isSubjectActive={isSubjectActive}
          />
        </div>
        <div>
          <InformantInfoButton
            onClick={() => togglePopup("Informant")}
            isInformantActive={isInformantActive}
          />
        </div>
        <div>
          <KinInfoButton
            onClick={() => togglePopup("Next of Kin")}
            isKinActive={isKinActive}
          />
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

  return (
    <div className="w-full h-full flex">
      {reload && (
        <div
          className={
            "w-full flex flex-col rounded-md p-4 space-y-5 border border-black bg-white"
          }
        >
          <div id="first_row" className="flex flex-row gap-5">
            <FormField
              inputType="text"
              labelName="contact_type"
              labelPrompt="Contact Type"
              labelStyles="text-sm pr-3"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles={
                state !== "Subject"
                  ? "w-fit border shadow-sm text-sm"
                  : "w-fit border shadow-sm text-sm mr-3"
              }
              defaultValue={currContacts["contact_type"]}
              className="flex flex-1"
            />
            {state !== "Subject" && (
              <Dropdown
                labelName={"relationship_with_subject"}
                labelPrompt={"Relationship"}
                labelStyles="text-sm pr-3"
                defaultValue={currContacts["relationship_with_subject"]}
                datalist={ENUM_CONTACT_RELATIONSHIP}
                onChange={changeHandler}
                inputStyles="w-fit text-clip overflow-hidden border shadow-sm text-sm"
                className="w-1/2 flex"
              />
            )}
          </div>

          <div id="second_row" className="flex flex-row gap-5 flex-wrap">
            <div className="flex flex-1 gap-3">
              <Dropdown
                labelName={"is_mailing_address_combo"}
                labelPrompt={"Send ADRC Mail Here"}
                labelStyles="text-sm pr-3"
                defaultValue={currContacts.is_mailing_address_combo}
                datalist={ENUM_YES_NO}
                onChange={changeHandler}
                inputStyles="text-clip overflow-hidden border shadow-sm text-sm"
                className="flex flex-1"
              />

              {(state === "Informant" || state === "Next of Kin") && (
                <FormField
                  inputType="checkbox"
                  labelName="live_with_subject"
                  labelPrompt="Check if living with subject"
                  labelStyles="w-[6rem] text-sm"
                  checkOptionsMap={CHECK_OPTIONS_CONTACTS_LIVE_WITH_SUBJECT_MAP(
                    {
                      subject_contact_live_with_subject:
                        currContacts.live_with_subject,
                    }
                  )}
                  onChange={changeHandler}
                  inputStyles="w-fit text-sm"
                />
              )}
            </div>
            <div className="flex flex-1 gap-3 mr-5">
              <Dropdown
                labelName={"agree_contact_for_scheduling_combo"}
                labelPrompt={"Contact This Person For Scheduling?"}
                labelStyles="text-sm pr-3"
                defaultValue={currContacts.agree_contact_for_scheduling_combo}
                datalist={ENUM_COMBO_YES_NO_UNKNOWN}
                onChange={changeHandler}
                inputStyles=" text-clip overflow-hidden text-sm border shadow-sm"
                className="flex flex-1 "
              />
              {(state === "Informant" || state === "Next of Kin") && (
                <FormField
                  inputType="checkbox"
                  labelName="autopsy_contact"
                  labelPrompt="Autopsy Contact"
                  labelStyles="text-sm w-[4rem]"
                  checkOptionsMap={CHECK_OPTIONS_CONTACTS_AUTOPSY_MAP({
                    autopsy_contact: currContacts.autopsy_contact,
                  })}
                  onChange={changeHandler}
                  inputStyles="w-fit text-sm"
                />
              )}
            </div>
            {state == "Subject" && (
              <div className="flex flex-row gap-4">
                <Dropdown
                  labelName={"salutation"}
                  labelPrompt={"Salutation"}
                  defaultValue={currContacts["salutation"]}
                  datalist={ENUM_CONTACTS_SALUTATION}
                  onChange={changeHandler}
                  labelStyles="w-fit text-sm pr-3"
                  inputStyles="w-fit text-clip overflow-hidden text-sm border shadow-sm"
                  className="flex-1 flex"
                />
                <FormField
                  inputType="checkbox"
                  labelName="include_in_email_blasts"
                  labelPrompt="email blast OK?"
                  labelStyles="text-sm w-[7rem]"
                  checkOptionsMap={CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP({
                    subject_contact_email_blast:
                      currContacts.include_in_email_blasts,
                  })}
                  onChange={changeHandler}
                  inputStyles="text-sm"
                  className="flex flex-1 gap-2"
                />
              </div>
            )}
          </div>

          <hr />

          {(state === "Informant" || state === "Next of Kin") && (
            <div id="third_row" className="flex flex-row gap-5 flex-wrap">
              <div className="flex flex-1 gap-2">
                <FormField
                  inputType="text"
                  labelName="first_name"
                  labelPrompt="Name"
                  placeholder="First"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  className="flex flex-1"
                  inputStyles="w-fit text-sm border shadow-sm"
                  labelStyles="w-[4rem] text-sm pr-3"
                  defaultValue={currContacts["first_name"]}
                />
                <FormField
                  inputType="text"
                  labelName="middle_name"
                  labelPrompt=""
                  placeholder="Middle"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  className="flex flex-1"
                  inputStyles="w-fit text-sm border shadow-sm"
                  labelStyles="text-sm"
                  defaultValue={currContacts["middle_name"]}
                />
                <FormField
                  inputType="text"
                  labelName="last_name"
                  labelPrompt=""
                  placeholder="Last"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  className="flex flex-1"
                  inputStyles="text-sm border shadow-sm"
                  labelStyles="text-sm"
                  defaultValue={currContacts["last_name"]}
                />
              </div>
              <div className="flex gap-3">
                <Dropdown
                  labelName={"salutation"}
                  labelPrompt={"Salutation"}
                  defaultValue={currContacts["salutation"]}
                  datalist={ENUM_CONTACTS_SALUTATION}
                  onChange={changeHandler}
                  labelStyles="w-fit text-sm pr-3"
                  inputStyles="w-fit text-clip overflow-hidden text-sm border shadow-sm"
                  className="flex-1 flex"
                />
                <FormField
                  inputType="checkbox"
                  labelName="include_in_email_blasts"
                  labelPrompt="email blast OK?"
                  labelStyles="text-sm w-[7rem]"
                  checkOptionsMap={CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP({
                    subject_contact_email_blast:
                      currContacts.include_in_email_blasts,
                  })}
                  onChange={changeHandler}
                  inputStyles="text-sm"
                  className="flex flex-1 gap-2"
                />
              </div>
            </div>
          )}

          <div id="fourth_row" className="flex flex-row w-full gap-5 flex-wrap">
            <FormField
              inputType="text"
              labelName="email_primary"
              labelPrompt="Email 1"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit text-sm border shadow-sm"
              labelStyles="w-[4rem] text-sm pr-3"
              defaultValue={currContacts["email_primary"]}
              className="flex flex-1"
            />
            <FormField
              inputType="text"
              labelName="email_secondary"
              labelPrompt="Email 2"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit text-sm border shadow-sm"
              labelStyles="w-fit text-sm pr-3"
              defaultValue={currContacts["email_secondary"]}
              className="flex flex-1"
            />
          </div>

          <div id="fifth_row" className="flex flex-row w-full gap-5 flex-wrap">
            <FormField
              inputType="text"
              labelName="address_street1"
              labelPrompt="Street 1"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit text-sm border shadow-sm"
              labelStyles="w-[4rem] text-sm pr-3"
              defaultValue={currContacts["address_street1"]}
              className="flex flex-1"
            />
            <FormField
              inputType="text"
              labelName="address_street2"
              labelPrompt="Street 2"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit text-sm border shadow-sm"
              labelStyles="w-fit text-sm pr-3"
              defaultValue={currContacts["address_street2"]}
              className="flex flex-1"
            />
            {/* <FormField
              inputType="text"
              labelName="address_city"
              labelPrompt="City"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-fit text-sm border shadow-sm"
              labelStyles="w-fit text-sm pr-3"
              defaultValue={currContacts["address_city"]}
              className="flex flex-1"
            />
            <Dropdown
              labelName={"address_state"}
              labelPrompt={"State"}
              defaultValue={currContacts["address_state"]}
              datalist={ENUM_STATES_ABBREV}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden text-sm border shadow-sm"
              labelStyles="w-fit text-sm"
            />
            <FormField
              inputType="number"
              labelName="address_zip"
              labelPrompt="Zip"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-12 text-sm border shadow-sm"
              labelStyles="w-fit text-sm"
              defaultValue={currContacts["address_zip"]}
            /> */}
          </div>

          <div id="_row" className="flex flex-row gap-8 flex-wrap">
            <div className="flex flex-1 gap-3 flex-row">
              <FormField
                inputType="text"
                labelName="address_city"
                labelPrompt="City"
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="w-fit text-sm border shadow-sm"
                labelStyles="w-[4rem] text-sm pr-3"
                defaultValue={currContacts["address_city"]}
                className="flex flex-1"
              />
              <Dropdown
                labelName={"address_state"}
                labelPrompt={"State"}
                defaultValue={currContacts["address_state"]}
                datalist={ENUM_STATES_ABBREV}
                onChange={changeHandler}
                inputStyles="w-12 text-clip overflow-hidden text-sm border shadow-sm"
                labelStyles="w-fit text-sm"
              />
              <FormField
                inputType="number"
                labelName="address_zip"
                labelPrompt="Zip"
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="w-[4rem] text-sm border shadow-sm"
                labelStyles="w-fit text-sm"
                defaultValue={currContacts["address_zip"]}
              />
            </div>
            <div className="flex flex-1 gap-3 flex-row">
              <FormField
                inputType="text"
                labelName="phone_primary"
                labelPrompt="Phone Primary"
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="w-fit text-sm border shadow-sm"
                labelStyles="w-fit text-sm pr-3"
                defaultValue={currContacts["phone_primary"]}
                className="flex flex-1"
              />
              <FormField
                inputType="checkbox"
                labelName="phone_primary_mobile"
                labelPrompt="Phone Primary Mobile"
                labelStyles="w-[7rem] text-sm"
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_PHONE_PRIMARY_MOBILE({
                  phone_primary_mobile: currContacts.phone_primary_mobile,
                })}
                onChange={changeHandler}
                inputStyles="w-fit text-sm"
              />
            </div>
            <div className="flex flex-1 gap-3 flex-row">
              <FormField
                inputType="text"
                labelName="phone_alt"
                labelPrompt="Phone Alt"
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="w-fit text-sm border shadow-sm"
                labelStyles="w-fit text-sm pr-3"
                defaultValue={currContacts["phone_alt"]}
                className="flex flex-1"
              />
              <FormField
                inputType="checkbox"
                labelName="phone_alt_mobile"
                labelPrompt="Phone Alt Mobile"
                labelStyles="w-[4rem] text-sm"
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_PHONE_ALT_MOBILE({
                  phone_alt_mobile: currContacts.phone_alt_mobile,
                })}
                onChange={changeHandler}
                inputStyles="w-fit text-sm"
              />
            </div>
          </div>

          {/* <div id="sixth_row" className="flex flex-row gap-8 flex-wrap">
            <div className="flex flex-1 gap-3 flex-row">
              <FormField
                inputType="text"
                labelName="phone_primary"
                labelPrompt="Phone Primary"
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="w-fit text-sm border shadow-sm"
                labelStyles="w-fit text-sm pr-3"
                defaultValue={currContacts["phone_primary"]}
                className="flex flex-1"
              />
              <FormField
                inputType="checkbox"
                labelName="phone_primary_mobile"
                labelPrompt="Phone Primary Mobile"
                labelStyles="w-[7rem] text-sm"
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_PHONE_PRIMARY_MOBILE({
                  phone_primary_mobile: currContacts.phone_primary_mobile,
                })}
                onChange={changeHandler}
                inputStyles="w-fit text-sm"
              />
            </div>
            <div className="flex flex-1 gap-3 flex-row">
              <FormField
                inputType="text"
                labelName="phone_alt"
                labelPrompt="Phone Alt"
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="w-fit text-sm border shadow-sm"
                labelStyles="w-fit text-sm pr-3"
                defaultValue={currContacts["phone_alt"]}
                className="flex flex-1"
              />
              <FormField
                inputType="checkbox"
                labelName="phone_alt_mobile"
                labelPrompt="Phone Alt Mobile"
                labelStyles="w-[4rem] text-sm"
                checkOptionsMap={CHECK_OPTIONS_CONTACTS_PHONE_ALT_MOBILE({
                  phone_alt_mobile: currContacts.phone_alt_mobile,
                })}
                onChange={changeHandler}
                inputStyles="w-fit text-sm"
              />
            </div>
          </div> */}

          <hr />

          <div id="seventh_row" className="flex flex-row space-x-3 w-full pt-2">
            <FormField
              inputType="text"
              labelName="comment"
              labelPrompt="Comment"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="w-full text-sm border shadow-sm"
              labelStyles="w-fit text-sm pr-3"
              defaultValue={currContacts["comment"]}
              className="flex flex-1"
            />
          </div>

          <div className="flex justify-center items-center mb-4">
            <button
              className="bg-black text-white flex justify-center rounded-3xl tn btn-padding w-1/3"
              onClick={() => togglePopup("Close")}
            >
              {" "}
              CLOSE{" "}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
