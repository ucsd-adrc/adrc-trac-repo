import Dropdown from "@/components/ui/dropdown";
import { MedRecordData } from "@/lib/types"
import { getClinicianName } from "@/lib/functions";

export const PopupWindow:React.FC<{ 
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  newRow: MedRecordData
  physicianDropdown: {[key: number] : string},
  }> = ({ changeHandler, newRow, physicianDropdown }) => {
    return (

    <Dropdown
      labelName={"staff_id"}
      labelPrompt={"Name"}
      labelStyles="text-base"
      datalist={physicianDropdown}
      defaultValue={(newRow as any)['staff_id']}
      inputStyles="w-40 text-clip overflow-hidden"
      onChange={changeHandler}
      byID
    />
    )
  }