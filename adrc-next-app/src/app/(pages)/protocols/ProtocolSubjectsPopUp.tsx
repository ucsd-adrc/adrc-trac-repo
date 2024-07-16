import { COMBOS } from "@/app/constants";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { useComboData } from "@/lib/hooks";
import { SubjectData, SubjReferredData } from "@/lib/types";
import { useMemo, useState } from "react";


export const ProtocolSubjectsPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  newRow: SubjReferredData;
  subjectDropdown: { [key: number]: string };
  scoreID?: Number;
  subjectList: SubjectData[];
  protocolID: number;
}> = ({ changeHandler, newRow, subjectDropdown, subjectList, protocolID }) => {
  const comboTableNames = useMemo(() => [COMBOS.referral_src, COMBOS.subject_referred_status], []);
  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);

  const handleSubjectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = parseInt(event.target.value, 10);
    const selectedSubject = subjectList.find((subject) => subject.id === selectedId);

    if (selectedSubject) {
      newRow.subject_id = selectedId;
      newRow.first_name = selectedSubject.first_name;
      newRow.last_name = selectedSubject.last_name;
      newRow.title = "";
      newRow.protocol_id = protocolID;

      changeHandler(event);
    }
  };

  return (
    <div className="flex w-full flex-col items-start gap-3 rounded-md bg-[#DCD2B4] p-4">
      <div className="flex w-full flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex w-full flex-col gap-4">
          <div className="flex w-full flex-col gap-2">
            <input type="hidden" name="protocol_id" value={protocolID} onChange={changeHandler} />
            <FormField
              inputType="date"
              labelName="initial_contact_date"
              labelPrompt="Initial Contact"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm flex-grow"
              onBlur={changeHandler}
              defaultValue={newRow.initial_contact_date}
              className="flex w-full items-center justify-between"
            />
            <Dropdown
              labelName="subject_id"
              labelPrompt="Subject"
              datalist={subjectDropdown}
              defaultValue={newRow.subject_id.toString()}
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm flex-grow"
              onChange={handleSubjectChange}
              className="flex w-full items-center justify-between"
              byID
            />
            <Dropdown
              labelName="subject_referred_status_combo"
              labelPrompt="Status"
              datalist={COMBO_ENUM_MAP[COMBOS.subject_referred_status]}
              defaultValue={newRow.subject_referred_status_combo}
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm flex-grow"
              onChange={changeHandler}
              className="flex w-full items-center justify-between"
            />
            <FormField
              inputType="date"
              labelName="subject_referred_status_date"
              labelPrompt="Status Date"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm flex-grow"
              onBlur={changeHandler}
              defaultValue={newRow.subject_referred_status_date}
              className="flex w-full items-center justify-between"
            />
            <FormField
              inputType="text"
              labelName="subject_referred_status_reason"
              labelPrompt="Status Reason"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm flex-grow"
              onBlur={changeHandler}
              defaultValue={newRow.subject_referred_status_reason}
              className="flex w-full items-center justify-between"
            />
            <FormField
              inputType="text"
              labelName="subject_referred_status_comment"
              labelPrompt="Status Comment"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm flex-grow"
              onBlur={changeHandler}
              defaultValue={newRow.subject_referred_status_comment}
              className="flex w-full items-center justify-between"
            />
            <FormField
              inputType="text"
              labelName="referring_physician_name"
              labelPrompt="Referring Physician"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm flex-grow"
              onBlur={changeHandler}
              defaultValue={newRow.referring_physician_name}
              className="flex w-full items-center justify-between"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
