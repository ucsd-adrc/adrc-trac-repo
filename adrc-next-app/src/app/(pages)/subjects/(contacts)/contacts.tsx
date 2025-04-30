"use client";
import {
  useEffect,
  useState,
  useRef,
  useMemo,
  useCallback,
  HTMLInputTypeAttribute,
  Dispatch,
  SetStateAction,
} from "react";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import Navigator from "@/components/ui/navigator";

import { CHECK_HAS_DIFFERENT_MAILING_ADDRESS_MAP } from "@/app/constants";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { ENUM_YES_NO } from "@/app/constants";
import {
  DefaultContactsData,
  ContactsData,
  DefaultComboStateAbbrevData,
  ComboStateAbbrevData,
  DefaultRecruitmentInfoData,
} from "@/lib/types";
import { getDataByID, resolveBoolDropdown } from "@/lib/functions";
import { useChangeHandler, useComboData, useCustomComboData } from "@/lib/hooks";
import { useModal } from "@/contexts/ModalContext";

export function Contacts({ subjectID }: { subjectID: number }) {
  const [contactType, setContactType] = useState("Participant");
  const prevContactType = useRef<string>("Participant");
  const firstUpdate = useRef<boolean>(true);
  const [reload, setReload] = useState(true);
  const contacts = useRef<{ [key: string]: ContactsData }>({
    Participant: { ...DefaultContactsData, subject_id: subjectID, contact_type: "Subject" },
    Informant: { ...DefaultContactsData, subject_id: subjectID, contact_type: "Informant" },
    "Autopsy Contact": { ...DefaultContactsData, subject_id: subjectID, contact_type: "Next of Kin" },
  });

  const updateContacts = (contact_type: string, contact_data: ContactsData) => {
    contacts.current[contact_type] = contact_data;
  };

  const [contactsData, setContactsData, changeHandler] = useChangeHandler<ContactsData>(
    DefaultContactsData,
    ENDPOINTS.contacts,
  );

  useEffect(() => {
    (async () => {
      contacts.current = {
        Participant: { ...DefaultContactsData, subject_id: subjectID, contact_type: "Subject" },
        Informant: { ...DefaultContactsData, subject_id: subjectID, contact_type: "Informant" },
        "Autopsy Contact": {
          ...DefaultContactsData,
          subject_id: subjectID,
          contact_type: "Next of Kin",
        },
      };

      const contactsInfo = await getDataByID(subjectID, ENDPOINTS.contacts, {
        ...DefaultContactsData,
        subject_id: subjectID,
      });

      contactsInfo.forEach((contact) => {
        updateContacts(contact.contact_type === "Subject" ? "Participant" : contact.contact_type, contact);
        updateContacts(contact.contact_type === "Next of Kin" ? "Autopsy Contact" : contact.contact_type, contact);
      });

      if (
        contacts.current.Participant.agree_contact_for_scheduling_combo !== "Yes" &&
        contacts.current.Informant.agree_contact_for_scheduling_combo !== "Yes"
      ) {
        contacts.current.Participant.valid = false;
        contacts.current.Informant.valid = false;
      }

      setContactsData(contacts.current[contactType]);
    })();
  }, [setContactsData, subjectID, contactsData.agree_contact_for_scheduling_combo]);

  useEffect(() => {
    if (!firstUpdate.current) {
      updateContacts(prevContactType.current, contactsData);
      setContactsData(contacts.current[contactType]);
      prevContactType.current = contactType;
    }

    firstUpdate.current = false;
  }, [contactType]);

  const CONTACT_TABS = {
    Participant: () => (
      <PopupWindow
        SetReload={setReload}
        subjectID={subjectID}
        reload={reload}
        state={"Participant"}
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
    "Autopsy Contact": () => (
      <PopupWindow
        SetReload={setReload}
        subjectID={subjectID}
        reload={reload}
        state={"Autopsy Contact"}
        currContacts={contactsData}
        changeHandler={changeHandler}
      />
    ),
  } as const;
  type ALLOWED_CONTACTS_TABS = keyof typeof CONTACT_TABS;

  return (
    <div className="my-5 space-y-5">
      <Navigator<ALLOWED_CONTACTS_TABS>
        defaultTab={"Participant"}
        reloadTab="Contacts"
        tabMappings={CONTACT_TABS}
        className="w-full bg-transparent px-5"
        selectionClass=""
        setReload={setReload}
        isContactsTab
        setContactType={setContactType}
        id={Number(1)}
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
  changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent, params?: any) => void;
}) {
  useEffect(() => {
    (async () => {
      if (reload == false) {
        SetReload(true);
      }
    })();
  }, [subjectID, reload]);

  const [addressFields, setAddressFields] = useState({
    address_street1: "",
    address_street2: "",
    address_city: "",
    address_zip: "",
  });

  useEffect(() => {
    setAddressFields({
      address_street1: currContacts.address_street1,
      address_street2: currContacts.address_street2,
      address_city: currContacts.address_city,
      address_zip: currContacts.address_zip,
    });
  }, [subjectID, reload, currContacts.live_with_subject]);

  const ComboTablenames = useMemo(
    () => [COMBOS.contact_relationship, COMBOS.yes_no, COMBOS.yes_no_unknown, COMBOS.salutation],
    [],
  );

  const COMBO_ENUM_MAP = useComboData(ComboTablenames, true);

  const stateAbbrevEnumMapper = useCallback(({ abbrev }: ComboStateAbbrevData) => `${abbrev}`, []);
  const COMBO_STATE_ABBREV_ENUM = useCustomComboData<ComboStateAbbrevData>({
    tableName: COMBOS.state_abbrev,
    defaultComboData: DefaultComboStateAbbrevData,
    comboMapperCallback: stateAbbrevEnumMapper,
  });

  return (
    <div className="flex w-2/3 flex-col gap-5">
      <div className="flex w-full">
        {reload && (
          <div className="z-0 -mt-1 w-fit flex-1 flex-col flex-wrap space-y-6 rounded-md border border-black bg-white p-4 lg:flex">
            <div className="flex flex-row flex-wrap">
              <div className="w-[7rem] text-sm">Contact Type</div>
              <div className="flex flex-1 flex-row flex-wrap gap-5">
                <div className="flex flex-1 flex-row gap-4">
                  <FormField
                    inputType="text"
                    labelName="contact_type"
                    labelPrompt=""
                    placeholder="Subject"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="w-full text-sm border shadow-sm"
                    defaultValue={state}
                    className="flex-1"
                    disabled
                  />
                </div>
                <div className="flex flex-1 items-center justify-end">
                  <div className="w-[10rem] pr-3 text-sm">Salutation</div>
                  <Dropdown
                    labelName={"salutation"}
                    labelPrompt={""}
                    defaultValue={currContacts["salutation"]}
                    datalist={COMBO_ENUM_MAP.combo_salutation}
                    onChange={changeHandler}
                    inputStyles="w-32 text-sm border shadow-sm"
                    className="flex-shrink-0"
                    placeholder="Salutation"
                  />
                </div>
              </div>
            </div>
            {state !== "Participant" && (
              <div className="flex flex-row">
                <div className="w-[7rem] text-sm">Name</div>
                <div className="flex flex-1 flex-row flex-wrap gap-5">
                  <div className="flex flex-1 flex-row gap-2">
                    <FormField
                      inputType="text"
                      labelName="first_name"
                      labelPrompt=""
                      placeholder="First"
                      onBlur={changeHandler}
                      onKeyDown={changeHandler}
                      className="flex w-24 flex-1"
                      inputStyles="text-sm border shadow-sm"
                      labelStyles=""
                      defaultValue={currContacts["first_name"]}
                    />
                    <FormField
                      inputType="text"
                      labelName="middle_name"
                      labelPrompt=""
                      placeholder="Middle"
                      onBlur={changeHandler}
                      onKeyDown={changeHandler}
                      className="flex w-14 flex-1"
                      inputStyles="text-sm border shadow-sm"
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
                      className="flex w-24 flex-1"
                      inputStyles="text-sm border shadow-sm"
                      labelStyles="text-sm"
                      defaultValue={currContacts["last_name"]}
                    />
                  </div>
                  <div className="lg:flex-2 flex flex-row gap-5 -lg:flex-1">
                    <Dropdown
                      labelName={"relationship_with_subject"}
                      labelPrompt={"Relationship"}
                      labelStyles="w-[10rem] text-sm pr-3"
                      defaultValue={currContacts["relationship_with_subject"]}
                      datalist={COMBO_ENUM_MAP.combo_subject_contact_relationship}
                      onChange={changeHandler}
                      inputStyles="w-32 text-clip overflow-hidden border shadow-sm text-sm"
                      className="flex flex-1"
                    />
                  </div>
                </div>
              </div>
            )}
            <div className="flex flex-row flex-wrap">
              <div className="w-[7rem] text-sm">Address</div>
              <div className="flex flex-1 flex-row flex-wrap gap-5">
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex flex-row gap-4">
                    <FormField
                      inputType="text"
                      labelName="address_street1"
                      labelPrompt=""
                      placeholder="Street 1"
                      onBlur={
                        !currContacts.has_different_mailing_address
                          ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                              changeHandler!(event, { extraField: "mailing_address_street1" });
                            }
                          : changeHandler
                      }
                      onKeyDown={
                        !currContacts.has_different_mailing_address
                          ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                              changeHandler!(event, { extraField: "mailing_address_street1" });
                            }
                          : changeHandler
                      }
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setAddressFields((prev: any) => ({ ...prev, address_street1: e.target.value }));
                      }}
                      inputStyles="w-full text-sm border shadow-sm"
                      labelStyles=""
                      defaultValue={currContacts["address_street1"]}
                      value={addressFields.address_street1}
                      className="flex-1"
                    />
                    <FormField
                      inputType="text"
                      labelName="address_street2"
                      labelPrompt=""
                      placeholder="Street 2"
                      onBlur={
                        !currContacts.has_different_mailing_address
                          ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                              changeHandler!(event, { extraField: "mailing_address_street2" });
                            }
                          : changeHandler
                      }
                      onKeyDown={
                        !currContacts.has_different_mailing_address
                          ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                              changeHandler!(event, { extraField: "mailing_address_street2" });
                            }
                          : changeHandler
                      }
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setAddressFields((prev: any) => ({ ...prev, address_street2: e.target.value }));
                      }}
                      inputStyles="w-full text-sm border shadow-sm"
                      labelStyles="w-fit text-sm"
                      defaultValue={currContacts["address_street2"]}
                      value={addressFields.address_street2}
                      className="flex-1"
                    />
                  </div>
                  <div className="flex flex-row items-stretch gap-4">
                    <div className="flex flex-1 items-stretch">
                      <FormField
                        inputType="text"
                        labelName="address_city"
                        labelPrompt=""
                        placeholder="City"
                        onBlur={
                          !currContacts.has_different_mailing_address
                            ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                                changeHandler!(event, { extraField: "mailing_address_city" });
                              }
                            : changeHandler
                        }
                        onKeyDown={
                          !currContacts.has_different_mailing_address
                            ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                                changeHandler!(event, { extraField: "mailing_address_city" });
                              }
                            : changeHandler
                        }
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          setAddressFields((prev: any) => ({ ...prev, address_city: e.target.value }));
                        }}
                        inputStyles="w-full text-sm border shadow-sm"
                        labelStyles="text-sm"
                        defaultValue={currContacts["address_city"]}
                        value={addressFields.address_city}
                        className="flex-1"
                      />
                    </div>
                    <div className="flex-1">
                      <Dropdown
                        labelName={"address_state"}
                        labelPrompt={""}
                        defaultValue={currContacts["address_state"]}
                        datalist={COMBO_STATE_ABBREV_ENUM}
                        onChange={
                          !currContacts.has_different_mailing_address
                            ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                                changeHandler!(event, { extraField: "mailing_address_state" });
                              }
                            : changeHandler
                        }
                        inputStyles="w-full text-sm border shadow-sm"
                        labelStyles="text-sm"
                        className="w-full"
                        placeholder="State"
                      />
                    </div>
                    <div className="flex flex-1 items-stretch">
                      <FormField
                        inputType="zip"
                        labelName="address_zip"
                        labelPrompt=""
                        placeholder="Zip"
                        onBlur={
                          !currContacts.has_different_mailing_address
                            ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                                changeHandler!(event, { extraField: "mailing_address_zip" });
                              }
                            : changeHandler
                        }
                        onKeyDown={
                          !currContacts.has_different_mailing_address
                            ? (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
                                changeHandler!(event, { extraField: "mailing_address_zip" });
                              }
                            : changeHandler
                        }
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          setAddressFields((prev: any) => ({ ...prev, address_zip: e.target.value }));
                        }}
                        inputStyles="w-full text-sm border shadow-sm"
                        labelStyles="text-sm"
                        defaultValue={currContacts["address_zip"]}
                        value={addressFields.address_zip}
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-end gap-2">
                  <FormField
                    inputType="checkbox"
                    labelName="has_different_mailing_address"
                    labelPrompt="Different mailing address?"
                    labelStyles="w-[9.3rem] text-sm"
                    inputStyles="text-sm"
                    checkOptionsMap={CHECK_HAS_DIFFERENT_MAILING_ADDRESS_MAP({
                      has_diff_mailing_address: currContacts.has_different_mailing_address,
                    })}
                    onChange={changeHandler}
                  />
                  <Dropdown
                    labelName={"is_mailing_address_combo"}
                    labelPrompt={"Send ADRC Mail Here"}
                    labelStyles="w-[10rem] text-sm pr-3"
                    defaultValue={currContacts.is_mailing_address_combo}
                    datalist={COMBO_ENUM_MAP.combo_yes_no}
                    onChange={changeHandler}
                    inputStyles="w-32 text-clip overflow-hidden border shadow-sm text-sm"
                    className="flex-2 flex justify-end align-bottom"
                  />

                  {state !== "Participant" && (
                    <Dropdown
                      labelName="live_with_subject"
                      labelPrompt="Living with participant"
                      labelStyles="w-[10rem] text-sm pr-3"
                      datalist={Object.values(ENUM_YES_NO)}
                      defaultValue={Number(currContacts["live_with_subject"])}
                      onChange={changeHandler}
                      inputStyles="w-32 text-sm border border-sm border-shadow"
                      className="flex-2 flex"
                      isBool
                    />
                  )}
                </div>
              </div>
            </div>

            {currContacts.has_different_mailing_address && (
              <div className="flex flex-row flex-wrap">
                <div className="w-[7rem] text-sm">Mailing Address</div>
                <div className="flex flex-1 flex-row flex-wrap gap-5">
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="flex flex-row gap-4">
                      <FormField
                        inputType="text"
                        labelName="mailing_address_street1"
                        labelPrompt=""
                        placeholder="Street 1"
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
                        inputStyles="w-full text-sm border shadow-sm"
                        labelStyles=""
                        defaultValue={currContacts["mailing_address_street1"]}
                        className="flex-1"
                      />
                      <FormField
                        inputType="text"
                        labelName="mailing_address_street2"
                        labelPrompt=""
                        placeholder="Street 2"
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
                        inputStyles="w-full text-sm border shadow-sm"
                        labelStyles="w-fit text-sm"
                        defaultValue={currContacts["mailing_address_street2"]}
                        className="flex-1"
                      />
                    </div>
                    <div className="flex flex-row items-stretch gap-4">
                      <div className="flex flex-1 items-stretch">
                        <FormField
                          inputType="text"
                          labelName="mailing_address_city"
                          labelPrompt=""
                          placeholder="City"
                          onBlur={changeHandler}
                          onKeyDown={changeHandler}
                          inputStyles="w-full text-sm border shadow-sm"
                          labelStyles="text-sm"
                          defaultValue={currContacts["mailing_address_city"]}
                          className="flex-1"
                        />
                      </div>
                      <div className="flex-1">
                        <Dropdown
                          labelName={"mailing_address_state"}
                          labelPrompt={""}
                          defaultValue={currContacts["mailing_address_state"]}
                          datalist={COMBO_STATE_ABBREV_ENUM}
                          onChange={changeHandler}
                          inputStyles="w-full text-sm border shadow-sm"
                          labelStyles="text-sm"
                          className="w-full"
                          placeholder="State"
                        />
                      </div>
                      <div className="flex flex-1 items-stretch">
                        <FormField
                          inputType="zip"
                          labelName="mailing_address_zip"
                          labelPrompt=""
                          placeholder="Zip"
                          onBlur={changeHandler}
                          onKeyDown={changeHandler}
                          inputStyles="w-full text-sm border shadow-sm"
                          labelStyles="text-sm"
                          defaultValue={currContacts["mailing_address_zip"]}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex w-[18rem] flex-col justify-end gap-2"> </div>
                </div>
              </div>
            )}

            <div className="flex w-full flex-row">
              <div className="w-[7rem] text-sm">Contact</div>
              <div className="flex flex-1 flex-col flex-wrap gap-2">
                <div className="mb-4 flex flex-row gap-5">
                  <FormField
                    inputType="email"
                    labelName="email_primary"
                    labelPrompt="Email"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="text-sm border border-sm shadow-sm"
                    labelStyles="w-[7rem] text-sm pr-3"
                    defaultValue={currContacts["email_primary"]}
                    className="flex flex-1"
                  />
                  <Dropdown
                    labelName="include_in_email_blasts"
                    labelPrompt="OK to Email?"
                    labelStyles="w-[10rem] text-sm pr-3"
                    datalist={Object.values(ENUM_YES_NO)}
                    onChange={changeHandler}
                    inputStyles="w-32 text-sm border border-sm border-shadow"
                    className="flex-2 flex"
                    defaultValue={resolveBoolDropdown(currContacts.include_in_email_blasts)}
                    isBool
                  />
                </div>
                <div className="mb-4 flex flex-1 flex-row gap-5">
                  <FormField
                    inputType="tel"
                    labelName="phone_primary"
                    labelPrompt="Phone Primary"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="text-sm border shadow-sm"
                    labelStyles="w-[7rem] text-sm pr-3"
                    defaultValue={currContacts["phone_primary"]}
                    className="flex flex-1"
                  />
                  <Dropdown
                    labelName="phone_primary_mobile"
                    labelPrompt="OK to Text?"
                    labelStyles="w-[10rem] text-sm pr-3"
                    datalist={Object.values(ENUM_YES_NO)}
                    defaultValue={resolveBoolDropdown(currContacts.phone_primary_mobile)}
                    onChange={changeHandler}
                    inputStyles="w-32 text-sm border border-sm border-shadow"
                    className="flex-2 flex"
                    isBool
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <FormField
                    inputType="tel"
                    labelName="phone_alt"
                    labelPrompt="Phone Alt"
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="text-sm border shadow-sm"
                    labelStyles="w-[7rem] text-sm pr-3"
                    defaultValue={currContacts["phone_alt"]}
                    className="flex flex-1"
                  />
                  <Dropdown
                    labelName="phone_alt_mobile"
                    labelPrompt="OK to Text?"
                    labelStyles="w-[10rem] text-sm pr-3"
                    defaultValue={resolveBoolDropdown(currContacts.phone_alt_mobile)}
                    datalist={Object.values(ENUM_YES_NO)}
                    onChange={changeHandler}
                    inputStyles="w-32 text-sm border border-sm border-shadow"
                    className="flex-2 flex"
                    isBool
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-row gap-5">
              <FormField
                inputType="textarea"
                labelName="comment"
                labelPrompt="Comment"
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="w-full min-h-[5rem] text-sm border shadow-sm"
                labelStyles="w-[7rem] text-sm pr-3"
                defaultValue={currContacts["comment"]}
                className="flex flex-1"
              />
              <div className="flex-2 flex flex-col gap-2">
                <Dropdown
                  labelName={"agree_contact_for_scheduling_combo"}
                  labelPrompt={"Contact This Person For Scheduling?"}
                  labelStyles="w-[10rem] text-sm pr-3"
                  defaultValue={currContacts.agree_contact_for_scheduling_combo}
                  datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                  onChange={changeHandler}
                  inputStyles="text-clip overflow-hidden text-sm border shadow-sm w-32"
                  className="flex"
                  alertCheck={currContacts.valid}
                  alertMessage="Must have at least one 'Yes' among 'Participant' and 'Informant'"
                />
                {(state === "Informant" || state === "Autopsy Contact") && (
                  <Dropdown
                    labelName="autopsy_contact"
                    labelPrompt="Autopsy Contact"
                    labelStyles="text-sm w-[10rem] pr-3"
                    datalist={Object.values(ENUM_YES_NO)}
                    defaultValue={Number(currContacts["autopsy_contact"])}
                    onChange={changeHandler}
                    inputStyles="w-32 text-sm border border-sm border-shadow"
                    className="flex"
                    byID
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
