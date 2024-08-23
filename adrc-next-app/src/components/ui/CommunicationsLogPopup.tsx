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
        inputType="text"
        labelName="username"
        labelPrompt="Username"
        labelStyles="text-base text-black"
        inputStyles="shadow-sm border"
        className="grid gap-1"
        defaultValue={rowData.username}
        onBlur={changeHandler}
        readOnly
      />
      <FormField
        inputType="date"
        labelName="date"
        labelPrompt="Date"
        labelStyles="text-base text-black"
        inputStyles="shadow-sm border"
        className="grid gap-1"
        onBlur={changeHandler}
      />
      <FormField
        inputType="textarea"
        labelName="reason"
        labelPrompt="Reason"
        labelStyles="text-base text-black"
        inputStyles="shadow-sm border"
        className="grid gap-1"
        onBlur={changeHandler}
      />
      <FormField
        inputType="textarea"
        labelName="result"
        labelPrompt="Result"
        labelStyles="text-base text-black"
        inputStyles="shadow-sm border"
        className="grid gap-1"
        onBlur={changeHandler}
      />
    </div>
  );
};
