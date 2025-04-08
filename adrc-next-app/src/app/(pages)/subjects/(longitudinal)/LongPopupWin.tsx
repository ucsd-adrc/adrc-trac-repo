import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useMemo } from "react";
import { DefaultVisitsData, VisitsData } from "@/lib/types";
import { COMBOS, CHECK_OPTIONS_TRANSPORTATION_MAP } from "@/app/constants";
import { useComboData } from "@/lib/hooks";

export const PopupWindow: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: VisitsData;
  clinicianDropdown: { [key: number]: string };
}> = ({ changeHandler, rowData, clinicianDropdown }) => {
  const comboTableNames = useMemo(
    () => [
      COMBOS.yes_no_na,
      COMBOS.yes_no_maybe,
      COMBOS.feedback_letter_send,
      COMBOS.compensation_made,
      COMBOS.coordinator_loc,
      COMBOS.md_loc,
      COMBOS.psych_loc,
      COMBOS.visits_comp_made,
    ],
    [],
  );

  const ENUM_COMBOS = useComboData(comboTableNames, true);

  const formFields1 = [
    {
      labelPrompt: "Coordinator",
      labelName1: "exam_date",
      labelName2: "visit_coordinator",
      labelName3: "coordinator_location",
      datalist: ENUM_COMBOS.combo_coordinator_location,
    },
    {
      labelPrompt: "MD",
      labelName1: "neuro_date",
      labelName2: "visit_md",
      labelName3: "md_location",
      datalist: ENUM_COMBOS.combo_md_location,
    },
    {
      labelPrompt: "Psychometrist",
      labelName1: "psych_date",
      labelName2: "visit_psychometrist",
      labelName3: "psychometrist_location",
      datalist: ENUM_COMBOS.combo_psych_location,
    },
    {
      labelPrompt: "Biometrist",
      labelName1: "biometrics_date",
      labelName2: "visit_biometrist",
      labelName3: "",
      datalist: [],
    },
  ];

  const formFields2 = [
    {
      labelPrompt: "NCRAD Collected",
      labelName: "ncrad_date_collected",
    },
    {
      labelPrompt: "NCRAD Sent",
      labelName: "ncrad_date_sent",
    },
    {
      labelPrompt: "Local Lab Sent",
      labelName: "local_lab_date_sent",
    },
  ];

  const formFields3 = [
    {
      labelPrompt: "Diagnosis Call Date",
      labelName: "diagnosis_call_date",
      inputType: "date",
      datalist: [],
    },
    {
      labelPrompt: "Diagnosis Call Clinician",
      labelName: "diagnosis_call_clinician",
      inputType: "dropdown",
      datalist: clinicianDropdown,
    },
    {
      labelPrompt: "Diagnosis Call Note",
      labelName: "diagnosis_call_note",
      inputType: "textarea",
      datalist: [],
    },
    {
      labelPrompt: "Diagnosis Letter Send Date",
      labelName: "diagnosis_letter_send_date",
      inputType: "date",
      datalist: [],
    },
    {
      labelPrompt: "Feedback Letter Send Date",
      labelName: "feedback_letter_send_date",
      inputType: "date",
      datalist: [],
    },
    {
      labelPrompt: "Appointment Letter Send Date",
      labelName: "apt_letter_send_date",
      inputType: "date",
      datalist: [],
    },
    {
      labelPrompt: "Transportation Provided",
      labelName: "visit_transportation_provided",
      inputType: "checkbox",
      datalist: [],
    },
    {
      labelPrompt: "Compensation Made",
      labelName: "compensation_made",
      inputType: "dropdown",
      datalist: ENUM_COMBOS.combo_accepted_rejected,
    },
    {
      labelPrompt: "Compensation Note",
      labelName: "compensation_note",
      inputType: "textarea",
      datalist: [],
    },
  ];

  return (
    <div className="flex w-fit flex-col items-center space-y-5 rounded rounded-md border border-black bg-[#FFF] p-4 text-sm">
      <div id="frameRow" className="flex flex-row space-x-10">
        <div id="yr_in_study" className="flex-grow-2 space-y-1">
          <FormField
            inputType="number"
            labelName="yr_in_study"
            labelPrompt="ADRC Year"
            defaultValue={rowData.yr_in_study || ""}
            className="grid gap-1"
            inputStyles="w-fit border shadow-sm"
            onBlur={changeHandler}
            readOnly
          />
        </div>
        <div id="uds_yr" className="flex-grow-2 space-y-1">
          <FormField
            inputType="number"
            labelName="uds_yr"
            labelPrompt="UDS Year"
            defaultValue={rowData.uds_yr || ""}
            className="grid gap-1"
            inputStyles="w-fit border shadow-sm"
            onBlur={changeHandler}
            readOnly
          />
        </div>
      </div>

      <div id="mid block" className="flex flex-col gap-10 lg:flex-row">
        <div id="left col" className="flex flex-1 flex-col content-start gap-8">
          <div className="flex flex-col content-start gap-5">
            {formFields1.map((field, index) => {
              return (
                <div key={field.labelName1} className="grid grid-cols-4 items-center gap-5">
                  <p className="mt-auto w-[5rem] shrink-0"> {field.labelPrompt} </p>
                  <FormField
                    inputType="date"
                    labelName={field.labelName1}
                    labelPrompt={index === 0 ? "Exam Date" : ""}
                    labelStyles="text-base text-sm"
                    defaultValue={rowData[field.labelName1 as keyof typeof rowData] as string}
                    className="grid gap-2"
                    inputStyles="border shadow-sm"
                    onBlur={changeHandler}
                  />
                  <Dropdown
                    labelName={field.labelName2}
                    labelPrompt={index === 0 ? "Name" : ""}
                    labelStyles="text-base text-sm"
                    datalist={clinicianDropdown}
                    defaultValue={(rowData as any)[field.labelName2] as number}
                    inputStyles="flex-1 flex text-clip overflow-hidden border shadow-sm"
                    onChange={changeHandler}
                    byID
                    className="grid gap-2"
                  />
                  {field.labelName2 !== "visit_biometrist" && (
                    <Dropdown
                      labelName={field.labelName3}
                      labelPrompt={index === 0 ? "Location" : ""}
                      labelStyles="text-base text-sm"
                      datalist={field.datalist}
                      defaultValue={(rowData as any)[field.labelName3] as string}
                      inputStyles="flex flex-1 text-clip overflow-hidden border shadow-sm"
                      onChange={changeHandler}
                      className="grid gap-2"
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-4 items-center gap-5">
            <div className="w-[5rem]" />
            {formFields2.map((field) => (
              <div key={field.labelName} className="flex flex-col">
                <FormField
                  inputType="date"
                  labelName={field.labelName}
                  labelPrompt={field.labelPrompt}
                  defaultValue={rowData[field.labelName as keyof typeof rowData] as string}
                  labelStyles="text-base w-[10.5rem] text-sm"
                  onBlur={changeHandler}
                  inputStyles="border shadow-sm"
                />
              </div>
            ))}
          </div>

          <FormField
            inputType="textarea"
            labelName="notes"
            labelPrompt="Note"
            defaultValue={rowData["notes" as keyof typeof rowData] as string}
            labelStyles="text-base text-sm"
            onBlur={changeHandler}
            inputStyles="border shadow-sm"
            className="grid gap-1"
          />
        </div>
        <div id="right col" className="flex-2 flex flex-row content-start gap-8">
          <div id="diagnosis" className="flex flex-1 flex-col gap-5">
            {formFields3.map((field, index) =>
              field.inputType === "dropdown" ? (
                <div key={field.labelName}>
                  <Dropdown
                    labelName={field.labelName}
                    labelPrompt={field.labelPrompt}
                    defaultValue={rowData[field.labelName as keyof typeof rowData] as string}
                    datalist={field.datalist}
                    onChange={changeHandler}
                    inputStyles="flex flex-initial text-clip overflow-hidden border shadow-sm w-[15rem]"
                    labelStyles="text-base text-sm w-[13rem]"
                    className="flex justify-between gap-3"
                  />
                </div>
              ) : (
                <div key={field.labelName}>
                  <FormField
                    inputType={field.inputType}
                    labelName={field.labelName}
                    labelPrompt={field.labelPrompt}
                    labelStyles="text-base text-sm w-[13rem]"
                    defaultValue={rowData[field.labelName as keyof typeof rowData] as string}
                    onBlur={changeHandler}
                    checkOptionsMap={CHECK_OPTIONS_TRANSPORTATION_MAP({
                      visit_transportation_provided: (rowData as any)[field.labelName],
                    })}
                    onChange={field.inputType === "checkbox" ? changeHandler : () => {}}
                    inputStyles={
                      field.inputType === "checkbox" ? "w-[15rem]" : "border shadow-sm flex-initial w-[15rem]"
                    }
                    className={"flex justify-between gap-3"}
                  />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
