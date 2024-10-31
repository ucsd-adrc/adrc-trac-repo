import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { CommunicationsLogData } from "@/lib/types";
import { COMBOS } from "@/app/constants";
import { useComboData } from "@/lib/hooks";
import { useState, useMemo } from "react";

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
  contactsMethodDropdown: { [key: number]: string };
  rowID?: Number;
}> = ({ changeHandler, rowData, protocolDropdown, contactsMethodDropdown }) => {
  const ComboTablenames = useMemo(
    () => [COMBOS.type_of_contact, COMBOS.spoke_to, COMBOS.regarding, COMBOS.outcome],
    [],
  );
  const COMBO_ENUM_MAP = useComboData(ComboTablenames);

  const emailPattern =
    "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*";

  const [typeOfContactDatalist, setTypeOfContactDatalist] = useState(
    COMBO_ENUM_MAP.combo_communications_log_type_of_contact,
  );
  const [outcomeDatalist, setOutcomeDatalist] = useState(COMBO_ENUM_MAP.combo_communications_log_outcome);

  const handleMethodOfContact = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.value;
    if (selected.includes("Informant")) {
      rowData.spoke_to = "Informant";
    } else if (selected.includes("Participant")) {
      rowData.spoke_to = "Participant";
    }

    if (RegExp(emailPattern).test(selected)) {
      setTypeOfContactDatalist(["email"]);
      setOutcomeDatalist(["Email/Text Sent", "Email/Text Received"]);
      rowData.contact_type = "email";
    } else if (selected === "Other (specify type below)") {
      setTypeOfContactDatalist(["", "mail", "in-person"]);
      setOutcomeDatalist(["Spoke to person", "Sent Physical Mail/Letter", "Received Physical Mail/Letter", "Other"]);
      rowData.contact_type = "";
      rowData.spoke_to = "";
    } else {
      setTypeOfContactDatalist(["blank", "text", "call"]);
      setOutcomeDatalist(["Spoke to person", "Left Voicemail", "Voicemail Received", "Other"]);
      rowData.contact_type = "blank";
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
        onChange={changeHandler}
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
      <Dropdown
        labelName="contacted_by"
        labelPrompt="Contacted By"
        labelStyles="w-[13rem] text-sm"
        datalist={["option 1", "option 2", "option 3"]}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.contacted_by}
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
        datalist={typeOfContactDatalist}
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
        datalist={outcomeDatalist}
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
      <Dropdown
        labelName="protocol_status"
        labelPrompt="Protocol Status"
        labelStyles="w-[13rem] text-sm"
        datalist={["option 1", "option 2", "option 3"]}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.protocol_status}
      />
    </div>
  );
};
