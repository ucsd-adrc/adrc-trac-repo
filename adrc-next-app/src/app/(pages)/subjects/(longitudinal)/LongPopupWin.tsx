import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useEffect, useMemo } from "react";
import { DefaultVisitsData, VisitsData } from "@/lib/types";
import { COMBOS, CHECK_OPTIONS_TRANSPORTATION_MAP } from "@/app/constants";
import { useComboData } from "@/lib/hooks";

export const PopupWindow: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  rowData: VisitsData;
  physicianDropdown: { [key: number]: string };
}> = ({ changeHandler, rowData, physicianDropdown }) => {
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
      labelPrompt: "MCRAD Sent",
      labelName: "ncrad_date_sent",
    },
    {
      labelPrompt: "Local Lab Sent",
      labelName: "local_lab_date_sent",
    },
  ];

  const formFields3 = [
    {
      labelPrompt: "Diagnosis Call Made",
      labelName: "diagnosis_call_made",
      inputType: "dropdown",
      datalist: ENUM_COMBOS.combo_yes_no_na,
    },
    {
      labelPrompt: "Diagnosis Call Note",
      labelName: "diagnosis_call_note",
      inputType: "text",
      datalist: [],
    },
    {
      labelPrompt: "Diagnosis Letter Sent",
      labelName: "diagnosis_letter_sent",
      inputType: "dropdown",
      datalist: ENUM_COMBOS.combo_yes_no_na,
    },
    {
      labelPrompt: "Feedback Letter Sent",
      labelName: "feedback_letter_sent",
      inputType: "dropdown",
      datalist: ENUM_COMBOS.combo_feedback_letter_sent,
    },
    {
      labelPrompt: "Appointment Letter Sent",
      labelName: "apt_letter_sent",
      inputType: "dropdown",
      datalist: ENUM_COMBOS.combo_yes_no_maybe,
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
    //<div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
    <div className="flex w-fit flex-col items-center space-y-5 rounded-md bg-[#DCD2B4] p-4">
      <div id="frameRow" className="flex flex-row space-x-10">
        <div id="yr_in_study" className="flex-grow-2 space-y-1">
          <FormField
            inputType="number"
            labelName="yr_in_study"
            labelPrompt="ADRC Year"
            defaultValue={rowData.yr_in_study || ""}
            className="grid gap-1"
            inputStyles="w-fit"
            onBlur={changeHandler}
          />
        </div>
        <div id="uds_yr" className="flex-grow-2 space-y-1">
          <FormField
            inputType="number"
            labelName="uds_yr"
            labelPrompt="UDS Year"
            defaultValue={rowData.uds_yr || ""}
            className="grid gap-1"
            inputStyles="w-fit"
            onBlur={changeHandler}
          />
        </div>
      </div>

      <div id="mid block" className="flex flex-row gap-16">
        <div id="left col" className="flex flex-col content-start gap-8">
          <div className="flex flex-col gap-5">
            {formFields1.map((field, index) => {
              return (
                <div key={field.labelName1} className="flex flex-row items-end gap-5">
                  <p className="w-[10rem] shrink-0"> {field.labelPrompt} </p>
                  <FormField
                    inputType="date"
                    labelName={field.labelName1}
                    labelPrompt={index === 0 ? "Exam Date" : ""}
                    labelStyles="text-base"
                    defaultValue={rowData[field.labelName1 as keyof typeof rowData] as string}
                    className={index === 0 ? "grid gap-2" : ""}
                    onBlur={changeHandler}
                  />
                  <Dropdown
                    labelName={field.labelName2}
                    labelPrompt={index === 0 ? "Name" : ""}
                    labelStyles="text-base"
                    datalist={physicianDropdown}
                    defaultValue={(rowData as any)[field.labelName2] as number}
                    inputStyles="w-40 text-clip overflow-hidden"
                    onChange={changeHandler}
                    byID
                    className={index === 0 ? "grid gap-2" : ""}
                  />
                  {field.labelName2 !== "visit_biometrist" && (
                      <Dropdown
                        labelName={field.labelName3}
                        labelPrompt={index === 0 ? "Location" : ""}
                        labelStyles="text-base"
                        datalist={field.datalist}
                        defaultValue={(rowData as any)[field.labelName3] as string}
                        inputStyles="w-40 text-clip overflow-hidden"
                        onChange={changeHandler}
                        className={index === 0 ? "grid gap-2" : ""}
                      />  
                  )}
                </div>
              );
            })}
        
          </div>

          <div className="flex flex-col content-start gap-5">
            {formFields2.map((field) => (
              <div key={field.labelName} className="flex flex-row gap-5">
                <FormField
                  inputType="date"
                  labelName={field.labelName}
                  labelPrompt={field.labelPrompt}
                  defaultValue={rowData[field.labelName as keyof typeof rowData] as string}
                  labelStyles="text-base w-[10.5rem]"
                  onBlur={changeHandler}
                />
              </div>
            ))}
          </div>

          <FormField
            inputType="textarea"
            labelName="notes"
            labelPrompt="Note"
            defaultValue={rowData["notes" as keyof typeof rowData] as string}
            labelStyles="text-base"
            onBlur={changeHandler}
          />
        </div>

        <div id="right col" className="flex flex-col content-start gap-8">
          <div></div>
          <div id="diagnosis" className="flex flex-col gap-5">
            {formFields3.map((field, index) =>
              field.inputType === "dropdown" ? (
                <div key={field.labelName}>
                  <Dropdown
                    labelName={field.labelName}
                    labelPrompt={field.labelPrompt}
                    defaultValue={rowData[field.labelName as keyof typeof rowData] as string}
                    datalist={field.datalist}
                    onChange={changeHandler}
                    inputStyles="w-20 text-clip overflow-hidden"
                    labelStyles="text-base w-[13rem]"
                  />
                </div>
              ) : (
                <div key={field.labelName}>
                  <FormField
                    inputType={field.inputType}
                    labelName={field.labelName}
                    labelPrompt={field.labelPrompt}
                    labelStyles="text-base w-[13rem]"
                    defaultValue={rowData[field.labelName as keyof typeof rowData] as string}
                    onBlur={changeHandler}
                    checkOptionsMap={CHECK_OPTIONS_TRANSPORTATION_MAP({
                      visit_transportation_provided: (rowData as any)[field.labelName],
                    })}
                    onChange={field.inputType === "checkbox" ? changeHandler : () => {}}
                  />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
    //</div>
  );
};
