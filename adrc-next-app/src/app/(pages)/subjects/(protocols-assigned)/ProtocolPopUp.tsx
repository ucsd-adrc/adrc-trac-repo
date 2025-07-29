import { useMemo, useCallback } from "react";
import FormField from "@/components/ui/formfield";
import { ProtoAssignedData, ProtocolData } from "@/lib/types";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS, REG_CHECKS } from "@/app/constants";
import React from "react";

export const ProtocolPopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: ProtoAssignedData;
  protocolDropdown: { [key: number]: string };
  rowID?: Number;
}> = ({ changeHandler, rowData, protocolDropdown, rowID }) => {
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
  if (rowData.subject_referred_status_combo === "") {
    rowData.subject_referred_status_combo = COMBO_ENUM_MAP[COMBOS.subject_referred_status][0];
  }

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

  return (
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex w-full flex-col gap-3 rounded border border-black bg-white p-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center">
            <Dropdown
              labelName="protocol_id"
              labelPrompt="Protocol"
              datalist={protocolDropdown}
              defaultValue={rowData.protocol_id}
              labelStyles="text-sm w-40 mr-2"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              className="flex items-center"
              byID
              disabled={Boolean(rowID)}
            />
          </div>
          <div className="flex items-center">
            <Dropdown
              labelName="referral_source_combo"
              labelPrompt="Referral Source"
              datalist={COMBO_ENUM_MAP[COMBOS.referral_src]}
              defaultValue={rowData.referral_source_combo}
              labelStyles="text-sm w-40 mr-2"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              className="flex items-center"
            />
          </div>
          <div className="flex items-center">
            <FormField
              inputType="date"
              labelName="consent_date"
              labelPrompt="Consent Date"
              labelStyles="text-sm w-40 mr-2"
              inputStyles="text-sm border shadow-sm w-96"
              onBlur={changeHandler}
              className="flex items-center"
              defaultValue={rowData.consent_date}
            />
          </div>
          <div className="flex items-center">
            <FormField
              inputType="date"
              labelName="subject_referred_status_date"
              labelPrompt="Status Date"
              labelStyles="text-sm w-40 mr-2"
              inputStyles="text-sm border shadow-sm w-96"
              onBlur={changeHandler}
              className="flex items-center"
              defaultValue={rowData.subject_referred_status_date}
            />
          </div>
          <div className="flex items-center">
            <Dropdown
              labelName="subject_referred_status_combo"
              labelPrompt="Status"
              datalist={COMBO_ENUM_MAP[COMBOS.subject_referred_status]}
              defaultValue={rowData.subject_referred_status_combo}
              labelStyles="text-sm w-40 mr-2"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              className="flex items-center"
            />
          </div>
          <div className="flex items-center">
            <Dropdown
              labelName="subject_referred_status_reason"
              labelPrompt="Status Reason"
              labelStyles="text-sm w-40 mr-2"
              inputStyles="text-sm border shadow-sm w-96"
              onChange={changeHandler}
              datalist={referred_reason_combo(rowData.subject_referred_status_combo)}
              defaultValue={rowData.subject_referred_status_reason}
              className="flex items-center"
            />
          </div>
          <div className="flex items-center">
            <FormField
              inputType="text"
              labelName="subject_referred_status_comment"
              labelPrompt="Status Comment"
              labelStyles="text-sm w-40 mr-2"
              inputStyles="text-sm border shadow-sm w-96"
              onBlur={changeHandler}
              defaultValue={rowData.subject_referred_status_comment}
              className="flex items-center"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
