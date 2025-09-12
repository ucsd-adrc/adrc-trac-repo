import { useMemo, useEffect, useState } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData, useChangeHandler } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { DefaultLPPopupData, LPPopupData } from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { XMarkIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/solid";
import { ValueOf } from "next/dist/shared/lib/constants";
import { parseEvent } from "@/lib/functions";
import { toast } from "sonner";

export const LPNotePopUp: React.FC<{
  defaultData?: any;
  subjectID: number;
  endpoint?: ValueOf<typeof ENDPOINTS>;
  setReloadTrigger: React.Dispatch<React.SetStateAction<number>>;
}> = ({ defaultData, subjectID, endpoint, setReloadTrigger }) => {
  type RData = typeof defaultData;
  const [rowData, setRowData] = useState<LPPopupData>(subjectID ? { ...defaultData, id: subjectID } : defaultData);
  const comboTableNames = useMemo(() => [COMBOS.yes_no_unknown], []);
  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);
  const [isOpen, setIsOpen] = useState(false);

  const changeHandler = (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
    const [fieldname, newVal] = parseEvent(rowData, event) as [keyof RData, RData[keyof RData]];
    if (!fieldname) {
      return;
    }

    const newData = {
      ...rowData,
      [fieldname]: newVal,
    };
    setRowData(newData);
  };

  const handleSave = () => {
    //const today = new Date().toISOString().split("T")[0] + "T00:00";
    //let rData = { ...rowData, lp_last_updated: today };
    let rData = { ...rowData };

    const request = new Request(`${endpoint}/${subjectID}?queryBy=lp`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(rData),
    });

    // push changes to db using passed in endpoint's PATCH handler
    const promise = fetch(request)
      .then((res) => {
        if (!res?.ok) {
          const err = `${res?.status ?? "NO STATUS"} ${res?.statusText ?? "NO STATUS TEXT"} - failed ${request.method} request [${request.body}]`;
          console.error(err);
          throw err;
        } else {
          console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`);
          setReloadTrigger((prev) => 1 - prev);
          return `LP Notes Updated`;
        }
        return res ? res.json() : null;
      })
      .catch((err) => {
        throw err;
      });

    toast.promise(promise, {
      loading: "Loading...",
      success: (msg) => msg,
      error: (msg) => msg,
    });

    // Close the popup
    setIsOpen(false);
  };

  useEffect(() => {
    (async () => {
      const lpInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_registry,
        { ...DefaultLPPopupData, id: subjectID },
        { queryBy: "lp" },
      );
      setRowData(lpInfo[0]);
    })();
  }, [setRowData, subjectID]);

  const cancel = () => {
    (async () => {
      const lpInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_registry,
        { ...DefaultLPPopupData, id: subjectID },
        { queryBy: "lp" },
      );
      setRowData(lpInfo[0]);
    })();
    setIsOpen(false);
  };

  const labelStyle = "w-[40rem] text-sm mr-2";
  const inputStyle = "w-50 overflow-ellipsis text-sm border shadow-sm";
  const BMICalculatorLink =
    "https://www.aarp.org/health/healthy-living/bmi-calculator/?cmp=4PQO4U31C8&gad_source=1&gad_campaignid=13127076374&gbraid=0AAAAAC1RsztqBzkeK0ENi5V9d4J-PF3EL&gclid=Cj0KCQjww-HABhCGARIsALLO6XzH0HhDq63NoLdB-jGXkuOl0tzyc76Iii70jC-2n5WS1vBX4RF1DRMaAmlGEALw_wcB&gclsrc=aw.ds";

  return (
    <div>
      <button className="btn btn-padding text-sm" onClick={() => setIsOpen(true)}>
        LP Note
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80">
          <div className="fixed left-[50%] top-[50%] z-50 flex h-auto max-h-[80vh] w-fit translate-x-[-50%] translate-y-[-50%] gap-4 bg-[#DCD2B4] p-4 shadow-lg duration-200 dark:border-slate-800 dark:bg-slate-950 sm:rounded-lg">
            <div className="flex flex-col space-y-3">
              <div className="align-center relative flex flex-row justify-center">
                <div>
                  <h2>LP Screening</h2>
                </div>
                <button
                  title="close"
                  className="l-36 absolute right-0 self-start rounded-3xl text-black"
                  onClick={cancel}
                >
                  {" "}
                  <XMarkIcon className="h-8" />{" "}
                </button>
              </div>
              <div className="flex w-fit flex-col space-y-5 overflow-y-auto rounded-md border border-black bg-[#FFF] p-4 text-sm">
                <div className="flex flex-row gap-5">
                  <FormField
                    inputType="date"
                    labelName="lp_last_updated"
                    labelPrompt="Last Updated"
                    disabled
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_last_updated}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_head_injuries"
                    labelPrompt="Have you experienced any recent head injuries (in the past few weeks), such as a fall or car accident?"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_head_injuries}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_med_conflcit_clot"
                    labelPrompt={`Do you take any medications that interfere with blood clotting, \"blood thinners\" such as Coumadin (warfarin), Pradaxa (dabigatran) or a high dose of aspirin every day?`}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_med_conflcit_clot}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_disease_conflcit_clot"
                    labelPrompt="Do you have a history of any diseases that interferes with blood clotting, such as hemophilia or thrombocytopenia (low platelets)?"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_disease_conflcit_clot}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_neurological_problems"
                    labelPrompt="Any new, serious neurological problems such as double vision, new headaches you've never had before or weakness, numbness, or tingling down one side of your body?"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_neurological_problems}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_allergy_lla"
                    labelPrompt="Any known allergy to lidocaine, latex or adhesives?"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_allergy_lla}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_spinal_injury"
                    labelPrompt="Have you ever had spinal surgery?"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_spinal_injury}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                {rowData.lp_spinal_injury == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="lp_yes_spinal_injury"
                      labelPrompt="If you answered Yes to having spinal surgery, please provide details."
                      defaultValue={rowData.lp_yes_spinal_injury}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      className="flex flex-1"
                      onChange={changeHandler}
                    />
                  </div>
                )}
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_spinal_fusion"
                    labelPrompt="Have you had a spinal fusion?"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_spinal_fusion}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                {rowData.lp_spinal_fusion == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="lp_yes_spinal_fusion"
                      labelPrompt="If you answered Yes to having a spinal fusion, please elaborate."
                      defaultValue={rowData.lp_yes_spinal_fusion}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      className="flex flex-1"
                      onChange={changeHandler}
                    />
                  </div>
                )}
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_spinal_stenosis"
                    labelPrompt="Do you have a history of spinal stenosis?"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_spinal_stenosis}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="lp_scoliosis"
                    labelPrompt="Do you have a history of scoliosis?"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_scoliosis}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                <div className="flex flex-col">
                  <div className="flex flex-row gap-5">
                    <Dropdown
                      labelName="lp_bmi"
                      labelPrompt="Is your BMI greater than 35?"
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      defaultValue={rowData.lp_bmi}
                      datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                      className="flex flex-1"
                      onChange={changeHandler}
                    />
                  </div>
                  <a
                    href={BMICalculatorLink}
                    className="inline-block flex flex-row items-center text-gray-400 transition hover:text-gray-800 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowTopRightOnSquareIcon className="h-4 pr-1" />
                    BMI Calculator
                  </a>
                </div>
                <div className="flex flex-row gap-5">
                  <FormField
                    inputType="textarea"
                    labelName="lp_notes"
                    labelPrompt="Notes"
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.lp_notes}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
              </div>
              <div className="align-center relative flex flex-row justify-center">
                <button
                  title="close"
                  className="tn btn-padding w-1/3 rounded-3xl bg-black text-white"
                  onClick={handleSave}
                >
                  SUBMIT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
