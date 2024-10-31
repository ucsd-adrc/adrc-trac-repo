import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { CommunicationsLogData } from "@/lib/types";
import { COMBOS } from "@/app/constants";
import { useComboData } from "@/lib/hooks";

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
  rowID?: Number;
}> = ({ changeHandler, rowData, protocolDropdown, protocolStatusList }) => {
  const handleProtocol = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.value;
    rowData.protocol_status = protocolStatusList[selected as any];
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
        datalist={["option 1", "option 2", "option 3"]}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.method_of_contact}
      />
      <Dropdown
        labelName="spoke_to"
        labelPrompt="Spoke to"
        labelStyles="w-[13rem] text-sm"
        datalist={["option 1", "option 2", "option 3"]}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.spoke_to}
      />
      <FormField
        inputType="text"
        labelName="regarding"
        labelPrompt="Regarding"
        labelStyles="text-base text-black w-[13rem] text-sm"
        inputStyles="shadow-sm border text-sm"
        className="flex flex-row"
        onBlur={changeHandler}
        defaultValue={rowData.regarding}
      />
      <Dropdown
        labelName="outcome"
        labelPrompt="Outcome"
        labelStyles="w-[13rem] text-sm"
        datalist={["option 1", "option 2", "option 3"]}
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
