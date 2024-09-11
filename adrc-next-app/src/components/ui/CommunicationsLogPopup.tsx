import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { CommunicationsLogData } from "@/lib/types";

export const CommunicationsLogPopup: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: CommunicationsLogData;
}> = ({ changeHandler, rowData }) => {
  return (
    <div className="flex w-96 flex-col space-y-5 rounded rounded-md border border-black bg-[#FFF] p-4 text-sm text-sm">
      {/*flex w-fit flex-col items-center space-y-5 rounded rounded-md border border-black bg-[#FFF] p-4 text-sm*/}
      <FormField
        inputType="date"
        labelName="contact_date"
        labelPrompt="Contact Date/Time"
        labelStyles="text-base text-black w-[13rem] text-sm"
        inputStyles="shadow-sm border text-sm"
        className="flex flex-1"
        onBlur={changeHandler}
        defaultValue={rowData.contact_date}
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
        labelName="contact_type"
        labelPrompt="Contact Type"
        labelStyles="w-[13rem] text-sm"
        datalist={["option 1", "option 2", "option 3"]}
        inputStyles="w-32 overflow-ellipsis text-sm border shadow-sm"
        className="flex flex-1"
        onChange={changeHandler}
        defaultValue={rowData.contact_type}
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
        inputType="textarea"
        labelName="reason"
        labelPrompt="Reason"
        labelStyles="text-base text-black"
        inputStyles="shadow-sm border"
        className="grid gap-1"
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
        labelName="result"
        labelPrompt="Result"
        labelStyles="text-base text-black"
        inputStyles="shadow-sm border"
        className="grid gap-1"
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
