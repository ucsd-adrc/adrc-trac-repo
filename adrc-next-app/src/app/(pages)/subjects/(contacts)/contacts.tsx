"use client";
import { useEffect, useState } from "react";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import Navigator from "@/components/ui/navigator";

import {
  CHECK_OPTIONS_CONTACTS_LIVE_WITH_SUBJECT_MAP,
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
  ENUM_CONTACT_RELATIONSHIP,
} from "@/app/constants";
import { DefaultContactsData, ContactsData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useChangeHandler } from "@/lib/hooks";

export function Contacts({ subjectID }: { subjectID: number }) {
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

  const CONTACT_TABS = {
    Subject: () => (
      <PopupWindow
        SetReload={setReload}
        subjectID={subjectID}
        reload={reload}
        state={"Subject"}
        currContacts={contactsData}
        changeHandler={changeHandler}
      />
    ),
    Informant: () => (
      <PopupWindow
        SetReload={setReload}
        subjectID={subjectID}
        reload={reload}
        state={"Informant"}
        currContacts={contactsData}
        changeHandler={changeHandler}
      />
    ),
    "Autospy Contact": () => (
      <PopupWindow
        SetReload={setReload}
        subjectID={subjectID}
        reload={reload}
        state={"Next of Kin"}
        currContacts={contactsData}
        changeHandler={changeHandler}
      />
    ),
  } as const;
  type ALLOWED_CONTACTS_TABS = keyof typeof CONTACT_TABS;

  return (
    <div className="my-5 space-y-5">
      <Navigator<ALLOWED_CONTACTS_TABS>
        defaultTab={"Subject"}
        tabMappings={CONTACT_TABS}
        className="px-5 w-full bg-transparent"
        selectionClass=""
        setReload={setReload}
        isContactsTab
      />
    </div>
  );
}

export function PopupWindow({
  SetReload,
  subjectID,
  reload,
  currContacts,
  state,
  changeHandler,
}: {
  SetReload: (rload: boolean) => void;
  subjectID: number;
  reload: boolean;
  currContacts: ContactsData;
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
    <div className="flex flex-col gap-5 w-full">
      <div className="flex w-full">
        {reload && (
          <div className="lg:flex flex-wrap w-full border border-black bg-white rounded-md p-4 z-0 -mt-1">
            <div
              className={"lg:w-1/2 lg:mr-5 -lg:mt-2 flex-1 flex-col space-y-5 "}
            >
              <div className="flex flex-col gap-5">
                <FormField
                  inputType="text"
                  labelName="contact_type"
                  labelPrompt="Contact Type"
                  labelStyles="w-[7rem] text-sm pr-3"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="w-fit border shadow-sm text-sm"
                  defaultValue={state}
                  className="flex flex-1"
                  disabled
                />
                {/* {state !== "Subject" && (
                    <Dropdown
                      labelName={"relationship_with_subject"}
                      labelPrompt={"Relationship"}
                      labelStyles="w-[7rem] text-sm pr-3"
                      defaultValue={currContacts["relationship_with_subject"]}
                      datalist={ENUM_CONTACT_RELATIONSHIP}
                      onChange={changeHandler}
                      inputStyles="w-fit text-clip overflow-hidden border shadow-sm text-sm"
                      className="flex flex-1"
                    />
                  )} */}
              </div>
              <div className="flex flex-row gap-5 flex-wrap">
                <Dropdown
                  labelName={"salutation"}
                  labelPrompt={"Salutation"}
                  defaultValue={currContacts["salutation"]}
                  datalist={ENUM_CONTACTS_SALUTATION}
                  onChange={changeHandler}
                  labelStyles="w-[7rem] text-sm pr-3"
                  inputStyles="w-fit text-clip overflow-hidden text-sm border shadow-sm"
                  className="flex-1 flex"
                />
                {state !== "Subject" && (
                  <Dropdown
                    labelName={"relationship_with_subject"}
                    labelPrompt={"Relationship"}
                    labelStyles="w-[6rem] text-sm pr-3"
                    defaultValue={currContacts["relationship_with_subject"]}
                    datalist={ENUM_CONTACT_RELATIONSHIP}
                    onChange={changeHandler}
                    inputStyles="w-fit text-clip overflow-hidden border shadow-sm text-sm"
                    className="flex flex-1"
                  />
                )}
              </div>
              {(state === "Informant" || state === "Next of Kin") && (
                <div id="third_row" className="flex flex-row flex-wrap">
                  <div className="flex text-sm w-[7rem]">Name</div>
                  <div className="flex flex-row flex-1 gap-2 flex-wrap">
                    <FormField
                      inputType="text"
                      labelName="first_name"
                      labelPrompt=""
                      placeholder="First"
                      onBlur={changeHandler}
                      onKeyDown={changeHandler}
                      className="flex flex-1"
                      inputStyles="w-fit text-sm border shadow-sm"
                      labelStyles="text-sm"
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
                </div>
              )}

              <div id="fifth_row" className="flex flex-row flex-wrap">
                <div className="flex text-sm w-[7rem]">Address</div>
                <div className="flex flex-row flex-1 gap-2 flex-wrap">
                  <FormField
                    inputType="text"
                    labelName="address_street1"
                    labelPrompt=""
                    placeholder="Street 1"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="w-fit text-sm border shadow-sm"
                    labelStyles="text-sm"
                    defaultValue={currContacts["address_street1"]}
                    className="flex flex-1"
                  />
                  <FormField
                    inputType="text"
                    labelName="address_street2"
                    labelPrompt=""
                    placeholder="Street 2"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="w-fit text-sm border shadow-sm"
                    labelStyles="w-fit text-sm"
                    defaultValue={currContacts["address_street2"]}
                    className="flex flex-1"
                  />
                  <FormField
                    inputType="text"
                    labelName="address_city"
                    labelPrompt=""
                    placeholder="City"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="w-[6rem] text-sm border shadow-sm"
                    labelStyles="text-sm"
                    defaultValue={currContacts["address_city"]}
                    className="flex flex-1"
                  />
                  <Dropdown
                    labelName={"address_state"}
                    labelPrompt={""}
                    defaultValue={currContacts["address_state"]}
                    datalist={ENUM_STATES_ABBREV}
                    onChange={changeHandler}
                    inputStyles="w-14 text-clip overflow-hidden text-sm border shadow-sm"
                    labelStyles="text-sm"
                    className="gap-0"
                    placeholder="State"
                  />
                  <FormField
                    inputType="number"
                    labelName="address_zip"
                    labelPrompt=""
                    placeholder="Zip"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="w-[4rem] text-sm border shadow-sm"
                    labelStyles="w-fit text-sm"
                    defaultValue={currContacts["address_zip"]}
                    className="gap-0"
                  />
                </div>
              </div>

              <div id="second_row" className="flex flex-row gap-3 flex-wrap">
                <Dropdown
                  labelName={"is_mailing_address_combo"}
                  labelPrompt={"Send ADRC Mail Here"}
                  labelStyles="w-[7rem] text-sm pr-3"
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
                    labelStyles="w-[10rem] text-sm"
                    checkOptionsMap={CHECK_OPTIONS_CONTACTS_LIVE_WITH_SUBJECT_MAP(
                      {
                        subject_contact_live_with_subject:
                          currContacts.live_with_subject,
                      }
                    )}
                    onChange={changeHandler}
                    inputStyles="w-fit text-sm"
                    className="gap-0"
                  />
                )}
              </div>

              <div
                id="fourth_row"
                className="flex flex-row w-full gap-3 flex-wrap"
              >
                <FormField
                  inputType="text"
                  labelName="email_primary"
                  labelPrompt="Email 1"
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="w-[10rem] text-sm border shadow-sm pr-1"
                  labelStyles="w-[7rem] text-sm pr-3"
                  defaultValue={currContacts["email_primary"]}
                  className="flex flex-1"
                />
                <FormField
                  inputType="checkbox"
                  labelName="include_in_email_blasts"
                  labelPrompt="Email blast OK?"
                  labelStyles="text-sm w-[10rem]"
                  checkOptionsMap={CHECK_OPTIONS_CONTACTS_EMAIL_BLAST_MAP({
                    subject_contact_email_blast:
                      currContacts.include_in_email_blasts,
                  })}
                  onChange={changeHandler}
                  inputStyles="text-sm"
                  className="gap-0"
                />
              </div>

              <div id="_row" className="flex flex-col gap-5 flex-wrap">
                <div className="flex flex-1 gap-3 flex-row">
                  <FormField
                    inputType="text"
                    labelName="phone_primary"
                    labelPrompt="Phone Primary"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="w-fit text-sm border shadow-sm"
                    labelStyles="w-[7rem] text-sm pr-3"
                    defaultValue={currContacts["phone_primary"]}
                    className="flex flex-1"
                  />
                  <FormField
                    inputType="checkbox"
                    labelName="phone_primary_mobile"
                    labelPrompt="Phone Primary Mobile"
                    labelStyles="w-[10rem] text-sm"
                    checkOptionsMap={CHECK_OPTIONS_CONTACTS_PHONE_PRIMARY_MOBILE(
                      {
                        phone_primary_mobile: currContacts.phone_primary_mobile,
                      }
                    )}
                    onChange={changeHandler}
                    inputStyles="w-fit text-sm"
                    className="gap-0"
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
                    labelStyles="w-[7rem] text-sm pr-3"
                    defaultValue={currContacts["phone_alt"]}
                    className="flex flex-1"
                  />
                  <FormField
                    inputType="checkbox"
                    labelName="phone_alt_mobile"
                    labelPrompt="Phone Alt Mobile"
                    labelStyles="w-[10rem] text-sm"
                    checkOptionsMap={CHECK_OPTIONS_CONTACTS_PHONE_ALT_MOBILE({
                      phone_alt_mobile: currContacts.phone_alt_mobile,
                    })}
                    onChange={changeHandler}
                    inputStyles="w-fit text-sm"
                    className="gap-0"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-3">
                  <Dropdown
                    labelName={"agree_contact_for_scheduling_combo"}
                    labelPrompt={"Contact This Person For Scheduling?"}
                    labelStyles="w-[7rem] text-sm pr-3"
                    defaultValue={
                      currContacts.agree_contact_for_scheduling_combo
                    }
                    datalist={ENUM_COMBO_YES_NO_UNKNOWN}
                    onChange={changeHandler}
                    inputStyles="text-clip overflow-hidden text-sm border shadow-sm"
                    className="flex flex-1 "
                  />
                  {(state === "Informant" || state === "Next of Kin") && (
                    <FormField
                      inputType="checkbox"
                      labelName="autopsy_contact"
                      labelPrompt="Autopsy Contact"
                      labelStyles="text-sm w-[10rem]"
                      checkOptionsMap={CHECK_OPTIONS_CONTACTS_AUTOPSY_MAP({
                        autopsy_contact: currContacts.autopsy_contact,
                      })}
                      onChange={changeHandler}
                      inputStyles="w-fit text-sm"
                      className="gap-0"
                    />
                  )}
                </div>
                <div className="flex flex-col">
                  <FormField
                    inputType="text"
                    labelName="comment"
                    labelPrompt="Comment"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="w-full text-sm border shadow-sm"
                    labelStyles="w-[7rem] text-sm pr-3"
                    defaultValue={currContacts["comment"]}
                    className="flex flex-1"
                  />
                </div>
              </div>
            </div>
            {/* <div className="-lg:hidden border-l border-black h-full py-4"></div>
            <div className={"lg:w-1/2 lg:ml-5 -lg:mt-5 flex-1 space-y-5 "}>
              <div id="first_row" className="flex flex-col gap-5"></div>
            </div> */}
          </div>
        )}
      </div>
    </div>
  );
}
