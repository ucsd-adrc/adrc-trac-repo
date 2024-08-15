import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { CommunicationsLogData } from "@/lib/types";

export const CommunicationsLogPopup: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: CommunicationsLogData;
}> = ({ changeHandler, rowData }) => {
  return (
    <div className="flex flex-col space-y-3">
      <FormField
        inputType="text"
        labelName="username"
        labelPrompt="Username"
        labelStyles="text-base text-black"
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
        className="grid gap-1"
        onBlur={changeHandler}
      />
      <FormField
        inputType="textarea"
        labelName="reason"
        labelPrompt="Reason"
        labelStyles="text-base text-black"
        className="grid gap-1"
        onBlur={changeHandler}
      />
      <FormField
        inputType="textarea"
        labelName="result"
        labelPrompt="Result"
        labelStyles="text-base text-black"
        className="grid gap-1"
        onBlur={changeHandler}
      />
    </div>
  );
};
