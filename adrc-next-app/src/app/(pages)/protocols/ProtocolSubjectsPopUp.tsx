import { COMBOS } from "@/app/constants";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { useParticipant } from "@/contexts/ParticipantContext";
import { useComboData } from "@/lib/hooks";
import { SubjectData, SubjReferredData } from "@/lib/types";
import { useMemo, useState } from "react";

export const ProtocolSubjectsPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: SubjReferredData;
  subjectDropdown: { [key: number]: string };
  rowID?: Number;
  subjectList: SubjectData[];
  protocolID: number;
  staffList: { [key: number]: string };
}> = ({ changeHandler, rowData, subjectDropdown, subjectList, protocolID, staffList }) => {

  const { participantData } = useParticipant();

  const comboTableNames = useMemo(() => [COMBOS.referral_src, COMBOS.subject_referred_status], []);
  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);

  const handleSubjectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = parseInt(event.target.value, 10);
    const selectedSubject = subjectList.find((subject) => subject.id === selectedId);

    if (selectedSubject) {
      rowData.subject_id = selectedId;
      rowData.first_name = selectedSubject.first_name;
      rowData.last_name = selectedSubject.last_name;
      rowData.title = "";
      rowData.protocol_id = protocolID;

      changeHandler(event);
    }
  };

  return (
    <div className="flex w-fit flex-col items-start gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex w-fit flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex w-fit flex-col gap-4">
          <div className="flex w-fit flex-col gap-2">
            <input type="hidden" name="protocol_id" value={protocolID} onChange={changeHandler} />
            <Dropdown
              labelName="subject_id"
              labelPrompt="Participant"
              datalist={subjectDropdown}
              defaultValue={rowData.subject_id.toString()}
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={handleSubjectChange}
              className="flex w-fit items-center justify-between"
              byID
            />
            <Dropdown
              labelName="subject_referred_status_combo"
              labelPrompt="Status"
              datalist={COMBO_ENUM_MAP[COMBOS.subject_referred_status]}
              defaultValue={rowData.subject_referred_status_combo}
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              className="flex w-fit items-center justify-between"
            />
            <FormField
              inputType="date"
              labelName="subject_referred_status_date"
              labelPrompt="Status Date"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onBlur={changeHandler}
              defaultValue={rowData.subject_referred_status_date}
              className="flex w-fit items-center justify-between"
            />
            <FormField
              inputType="text"
              labelName="subject_referred_status_reason"
              labelPrompt="Status Reason"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onBlur={changeHandler}
              defaultValue={rowData.subject_referred_status_reason}
              className="flex w-fit items-center justify-between"
            />
            <FormField
              inputType="text"
              labelName="subject_referred_status_comment"
              labelPrompt="Status Comment"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onBlur={changeHandler}
              defaultValue={rowData.subject_referred_status_comment}
              className="flex w-fit items-center justify-between"
            />
            <Dropdown
              labelName="referral_source_combo"
              labelPrompt="Referral Source"
              datalist={COMBO_ENUM_MAP[COMBOS.referral_src]}
              defaultValue={rowData.referral_source_combo}
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              className="flex w-fit items-center justify-between"
            />
            <Dropdown
              labelName="referring_clinician_name"
              labelPrompt="Referring Clinician"
              datalist={staffList}
              defaultValue={rowData.referring_clinician_name}
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              byID
              className="flex w-fit items-center justify-between"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
