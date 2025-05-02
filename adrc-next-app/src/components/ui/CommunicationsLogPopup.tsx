import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { CommunicationsLogData } from "@/lib/types";
import { COMBOS } from "@/app/constants";
import { useComboData } from "@/lib/hooks";
import { useState, useMemo, useEffect } from "react";

function getCurrentDateTime() {
  // The swedish locale formats the current datetime string in the user's timezone to yyyy-mm-dd hh:mm:ss
  // We replace the space in the formatted datetime string to "T" to mimic the ISO format without the timezone suffix
  // (using toISOString() would change the user's datetime to UTC timezone)
  // The "datetime-local" input type uses this format to display datetime
  const now = new Date().toLocaleString("sv-SE").replace(" ", "T");
  return now;
}

export const CommunicationsLogPopup: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: CommunicationsLogData;
  protocolDropdown: { [key: number]: string };
  protocolStatusList: { [key: number]: string };
  contactsMethodDropdown: { [key: number]: string };
  rowID?: Number;
}> = ({ changeHandler, rowData, protocolDropdown, protocolStatusList, contactsMethodDropdown }) => {
  // Handle auto-populating protocol status
  const handleProtocol = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.value;
    rowData.protocol_status = protocolStatusList[selected as any] ?? "";
    changeHandler(e);
  };

  // Handle checkbox for choosing whether the contacter is the documenter
  const [isContactedByDocumenter, setIsContactedByDocumenter] = useState(false);
  const [contactedBy, setContactedBy] = useState("");

  useEffect(() => {
    setIsContactedByDocumenter(rowData.documented_by === rowData.contacted_by);
    setContactedBy(rowData.contacted_by);
  }, [rowData.contacted_by]);

  const handleContactedByDocumenter = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setContactedBy(rowData.documented_by);
      rowData.contacted_by = rowData.documented_by;
    } else {
      setContactedBy("");
      rowData.contacted_by = "";
    }
    setIsContactedByDocumenter(e.target.checked);
  };

  // dropdown options for "Type of Contact", "Spoke To", "Regarding", "Outcome", "Protocol Status"
  const ComboTablenames = useMemo(
    () => [
      COMBOS.type_of_contact_email,
      COMBOS.type_of_contact_phone,
      COMBOS.type_of_contact_other,
      COMBOS.spoke_to,
      COMBOS.regarding,
      COMBOS.outcome_email,
      COMBOS.outcome_phone,
      COMBOS.outcome_other,
    ],
    [],
  );
  const COMBO_ENUM_MAP = useComboData(ComboTablenames, true);

  // For handling dropdown options conditional on the selected "Method of Contact"
  const emailPattern =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*/;
  const phonePattern = /^(?:\d+|\(\d{3}\))([-/.]?)\d*([-/.]?)\d* [\(\[]*/;

  const outcomeList = () => {
    if (RegExp(emailPattern).test(rowData.method_of_contact)) {
      return COMBO_ENUM_MAP.combo_communications_log_outcome_email;
    } else if (RegExp(phonePattern).test(rowData.method_of_contact)) {
      return COMBO_ENUM_MAP.combo_communications_log_outcome_phone;
    } else {
      return COMBO_ENUM_MAP.combo_communications_log_outcome_other;
    }
  };

  const typeOfContactList = () => {
    if (RegExp(emailPattern).test(rowData.method_of_contact)) {
      return COMBO_ENUM_MAP.combo_communications_log_type_of_contact_email;
    } else if (RegExp(phonePattern).test(rowData.method_of_contact)) {
      return COMBO_ENUM_MAP.combo_communications_log_type_of_contact_phone;
    } else {
      return COMBO_ENUM_MAP.combo_communications_log_type_of_contact_other;
    }
  };

  const handleMethodOfContact = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.value;
    const spoke_to = selected.slice(selected.lastIndexOf(" ") + 1, -1);
    if (COMBO_ENUM_MAP.combo_communications_log_spoke_to.includes(spoke_to)) {
      rowData.spoke_to = spoke_to;
    }

    if (RegExp(emailPattern).test(selected)) {
      rowData.contact_type = COMBO_ENUM_MAP.combo_communications_log_type_of_contact_email[0];
    } else if (RegExp(phonePattern).test(selected)) {
      rowData.contact_type = COMBO_ENUM_MAP.combo_communications_log_type_of_contact_phone[0];
    } else {
      rowData.contact_type = COMBO_ENUM_MAP.combo_communications_log_type_of_contact_other[0];
      rowData.spoke_to = "";
    }

    changeHandler(e);
  };

  return (
    <div className="flex w-[60vw] flex-col space-y-5 rounded rounded-md border border-black bg-[#FFF] p-4 text-sm text-sm">
      <Dropdown
        labelName="protocol_id"
        labelPrompt="Protocol"
        labelStyles="w-[13rem] text-sm"
        datalist={protocolDropdown}
        defaultValue={rowData.protocol_id}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={handleProtocol}
        byID
      />
      <FormField
        inputType="datetime-local"
        labelName="contact_date_and_time"
        labelPrompt="Contact Date/Time"
        labelStyles="text-base text-black w-[13rem] text-sm"
        inputStyles="shadow-sm border text-sm"
        className="flex flex-1"
        onBlur={changeHandler}
        defaultValue={getCurrentDateTime()}
        step="any"
      />
      <FormField
        inputType="text"
        labelName="documented_by"
        labelPrompt="Documented By"
        labelStyles="text-base text-black w-[13rem] text-sm"
        inputStyles="shadow-sm border text-sm"
        className="flex flex-1"
        onBlur={changeHandler}
        defaultValue={rowData.documented_by}
        readOnly
        disabled
      />
      <FormField
        inputType="checkbox"
        labelName=""
        labelPrompt="Contacted by Documenter"
        labelStyles="w-[12.25rem] text-sm"
        checkOptionsMap={{
          key: { label: "", checked: isContactedByDocumenter },
        }}
        onChange={handleContactedByDocumenter}
      />
      <FormField
        inputType="text"
        labelName="contacted_by"
        labelPrompt="Contacted By"
        labelStyles="text-base text-black w-[13rem] text-sm"
        inputStyles="shadow-sm border text-sm"
        className="flex flex-1"
        onBlur={changeHandler}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setContactedBy(e.target.value)}
        defaultValue={contactedBy}
        value={contactedBy}
        disabled={isContactedByDocumenter}
      />
      <Dropdown
        labelName="method_of_contact"
        labelPrompt="Method of Contact"
        labelStyles="w-[13rem] text-sm"
        datalist={contactsMethodDropdown}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={handleMethodOfContact}
        defaultValue={rowData.method_of_contact}
      />
      <Dropdown
        labelName="contact_type"
        labelPrompt="Type of Contact"
        labelStyles="w-[13rem] text-sm"
        datalist={typeOfContactList()}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.contact_type}
      />
      <Dropdown
        labelName="spoke_to"
        labelPrompt="Spoke to"
        labelStyles="w-[13rem] text-sm"
        datalist={COMBO_ENUM_MAP.combo_communications_log_spoke_to}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.spoke_to}
        disabled={rowData.method_of_contact !== "Other (specify type below)"}
      />
      <Dropdown
        labelName="regarding"
        labelPrompt="Regarding"
        labelStyles="text-base text-black w-[13rem] text-sm"
        inputStyles="shadow-sm border text-sm"
        datalist={COMBO_ENUM_MAP.combo_communications_log_regarding}
        className="flex flex-row"
        onChange={changeHandler}
        defaultValue={rowData.regarding}
      />
      <Dropdown
        labelName="outcome"
        labelPrompt="Outcome"
        labelStyles="w-[13rem] text-sm"
        datalist={outcomeList()}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.outcome}
      />
      <FormField
        inputType="textarea"
        labelName="comments"
        labelPrompt="Comments"
        labelStyles="text-base text-black w-[13rem] text-sm"
        inputStyles="shadow-sm border text-sm"
        className="flex flex-row"
        onBlur={changeHandler}
        defaultValue={rowData.comments}
      />
      <FormField
        inputType="text"
        labelName="protocol_status"
        labelPrompt="Protocol Status"
        labelStyles="w-[13rem] text-sm"
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.protocol_status}
        readOnly
      />
    </div>
  );
};
