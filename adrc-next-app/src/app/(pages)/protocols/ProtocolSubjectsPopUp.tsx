import { COMBOS } from "@/app/constants";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { useParticipant } from "@/contexts/ParticipantContext";
import { usePopupContext } from "@/contexts/PopupContext";
import { useProtocolContext } from "@/contexts/ProtocolContext";
import { useComboData } from "@/lib/hooks";
import { SubjectData, SubjReferredData } from "@/lib/types";
import { useEffect, useMemo, useState, useCallback } from "react";

export const ProtocolSubjectsPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: SubjReferredData;
  subjectDropdown: { [key: number]: string };
  rowID?: Number;
  subjectList: SubjectData[];
  protocolID: number;
  staffList: { [key: number]: string };
  promotorasStaffList: { [key: number]: string };
}> = ({ changeHandler, rowData, subjectDropdown, rowID, subjectList, protocolID, staffList, promotorasStaffList }) => {
  const { participantData } = useParticipant();
  const { subjectSelected } = usePopupContext();
  const { protocolId } = useProtocolContext();
  const [fullName, setFullName] = useState<string>();

  useEffect(() => {
    if (subjectSelected) {
      rowData.first_name = participantData.firstName;
      rowData.last_name = participantData.lastName;
      rowData.title = "";
      rowData.subject_id = participantData.id;
      rowData.protocol_id = protocolId;
    }
    setFullName(
      rowID
        ? subjectDropdown[rowData.subject_id]
        : `${participantData.firstName} ${participantData.middleName ? participantData.middleName + " " : ""}${participantData.lastName}`.trim(),
    );
  }, [subjectSelected, participantData, protocolId, rowData]);

  const comboTableNames = useMemo(
    () => [
      COMBOS.referral_src,
      COMBOS.subject_referred_status,
      COMBOS.referred_reason_pending,
      COMBOS.referred_reason_declined,
      COMBOS.referred_reason_excluded,
    ],
    [],
  );
  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);

  const referred_reason_combo = useCallback(
    (referred_status: string) => {
      switch (referred_status) {
        case "PENDING":
          return COMBO_ENUM_MAP[COMBOS.referred_reason_pending];
        case "Participant DECLINED":
          return COMBO_ENUM_MAP[COMBOS.referred_reason_declined];
        case "PI EXCLUDED":
          return COMBO_ENUM_MAP[COMBOS.referred_reason_excluded];
        default:
          return [];
      }
    },
    [COMBO_ENUM_MAP],
  );

  const clinician_combo = useCallback((referral_source: string) => {
    if (referral_source.includes("Promotores")) {
      return promotorasStaffList;
    } else {
      return staffList;
    }
  }, []);

  if (rowData.subject_referred_status_combo === "") {
    rowData.subject_referred_status_combo = COMBO_ENUM_MAP[COMBOS.subject_referred_status][0];
  }

  return (
    <div className="flex w-fit flex-col items-start gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex w-fit flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex w-fit flex-col gap-4">
          <div className="flex w-fit flex-col gap-2">
            <FormField
              inputType="text"
              labelName="subject_id"
              labelPrompt="Subject"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onBlur={changeHandler}
              defaultValue={fullName}
              className="flex w-fit items-center justify-between"
              readOnly
              disabled
            />
            <div className="flex items-center">
              <FormField
                inputType="string"
                labelName="protocol_key"
                labelPrompt="Protocol Participant ID"
                labelStyles="text-sm w-40"
                inputStyles="text-sm border shadow-sm w-96"
                onBlur={changeHandler}
                className="flex items-center"
                defaultValue={rowData.protocol_key}
                disabled={[346, 55].includes(protocolID)}
              />
            </div>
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
            <Dropdown
              labelName="subject_referred_status_reason"
              labelPrompt="Status Reason"
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              datalist={referred_reason_combo(rowData.subject_referred_status_combo)}
              defaultValue={rowData.subject_referred_status_reason}
              className="flex w-fit items-center justify-between"
            />
            <FormField
              inputType="textarea"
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
              datalist={clinician_combo(rowData.referral_source_combo)}
              defaultValue={rowData.referring_clinician_name}
              labelStyles="text-sm w-40"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              className="flex w-fit items-center justify-between"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
