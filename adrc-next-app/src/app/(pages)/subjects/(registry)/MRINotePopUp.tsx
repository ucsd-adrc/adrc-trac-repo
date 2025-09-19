import { useMemo, useEffect, useState } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";
import { useChangeHandler } from "@/lib/hooks";
import { DefaultMRIPopupData, MRIPopupData, SubjectRegistryData } from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID, parseEvent } from "@/lib/functions";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { ValueOf } from "next/dist/shared/lib/constants";
import { toast } from "sonner";

export const MRINotePopUp: React.FC<{
  defaultData?: any;
  subjectID: number;
  endpoint?: ValueOf<typeof ENDPOINTS>;
  setReloadTrigger: React.Dispatch<React.SetStateAction<number>>;
}> = ({ defaultData, subjectID, endpoint, setReloadTrigger }) => {
  type RData = typeof defaultData;
  const [rowData, setRowData] = useState<MRIPopupData>(subjectID ? { ...defaultData, id: subjectID } : defaultData);
  const [isOpen, setIsOpen] = useState(false);
  const comboTableNames = useMemo(() => [COMBOS.yes_no_unknown], []);

  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);

  const labelStyle = "w-[40rem] text-sm mr-2";
  const inputStyle = "w-50 overflow-ellipsis text-sm border shadow-sm";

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
    let rData = { ...rowData };

    const request = new Request(`${endpoint}/${subjectID}?queryBy=mri`, {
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
          return `MRI Notes Updated`;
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
      const mriInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_registry,
        { ...DefaultMRIPopupData, id: subjectID },
        { queryBy: "mri" },
      );
      setRowData(mriInfo[0]);
    })();
  }, [setRowData, subjectID]);

  const cancel = () => {
    (async () => {
      const mriInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_registry,
        { ...DefaultMRIPopupData, id: subjectID },
        { queryBy: "mri" },
      );
      setRowData(mriInfo[0]);
    })();
    setIsOpen(false);
  };

  return (
    <div>
      <button className="btn btn-padding text-sm" onClick={() => setIsOpen(true)}>
        MRI Note
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80">
          <div className="fixed left-[50%] top-[50%] z-50 flex h-auto max-h-[80vh] w-fit translate-x-[-50%] translate-y-[-50%] gap-4 bg-[#DCD2B4] p-4 shadow-lg duration-200 dark:border-slate-800 dark:bg-slate-950 sm:rounded-lg">
            <div className="flex flex-col space-y-3">
              <div className="align-center relative flex flex-row justify-center">
                <div>
                  <h2>MRI Screening</h2>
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
                    labelName="mri_last_updated"
                    labelPrompt="Last Updated"
                    disabled
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    defaultValue={rowData.mri_last_updated}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-row gap-5">
                  <Dropdown
                    labelName="mri_contraindicat_pacemaker"
                    labelPrompt="Do you have a heart pacemaker?"
                    labelStyles={labelStyle}
                    defaultValue={rowData.mri_contraindicat_pacemaker}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    inputStyles={inputStyle}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>
                {rowData.mri_contraindicat_pacemaker == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_contraindicat_pacemaker_note"
                      labelPrompt="If you answered Yes to the above question, please indicate where on the body the device is located, as well as any relevant information. (e.g. Type of Material/How Long Ago)"
                      defaultValue={rowData.mri_contraindicat_pacemaker_note}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_contraindicat_metalhead"
                    labelPrompt="Is there a possibility of metal in your head?"
                    defaultValue={rowData.mri_contraindicat_metalhead}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_contraindicat_metalhead == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_contraindicat_metalhead_note"
                      labelPrompt="If you answered Yes to the above question, please indicate any relevant Information. (e.g. Type of Material/How Long Ago)"
                      defaultValue={rowData.mri_contraindicat_metalhead_note}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      className="flex flex-1"
                      onChange={changeHandler}
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_contraindicat_metaleyes"
                    labelPrompt="Is there the possibility of metal in your eyes or have you ever needed an eyewash having worked with metals?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_contraindicat_metaleyes}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    className="flex flex-1"
                    onChange={changeHandler}
                  />
                </div>

                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_contraindicat_metaldevice"
                    labelPrompt="Do you have an implanted metal device? (cochlear implant, metal ear tubes. tens unit, bone simulator, insulin or other medication pump, automatic defibrillator, internal pacing wires)"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_contraindicat_metaldevice}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_contraindicat_metaldevice == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_contraindicat_metaldevice_note"
                      labelPrompt="If you answered Yes to the above question, please indicate what the device is, where on the body the device is located, as well as any relevant information. (e.g. Type of Material/How Long Ago)"
                      defaultValue={rowData.mri_contraindicat_metaldevice_note}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_metal_dental"
                    labelPrompt="Have you had any metallic dental implants (posts, crowns) within the past 6 weeks?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_metal_dental}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_bone_joint_surg"
                    labelPrompt="Have you had any bone, tendon, spine, or joint surgery in the last 6 weeks?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_bone_joint_surg}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_weight_req"
                    labelPrompt="Do you weigh more than 300 lbs (135kg)?"
                    defaultValue={rowData.mri_weight_req}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_pregnant"
                    labelPrompt="Is there any possibility that you may be pregnant?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_pregnant}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_claustrophobia"
                    labelPrompt="Do you suffer with claustrophobia?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_claustrophobia}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_med_prob_laying"
                    labelPrompt="Do you have any medical problems when you lie flat on your back? (breathing problems, back pain, nausea)"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_med_prob_laying}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_med_prob_laying == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_yes_laying_pain"
                      labelPrompt="If you answered yes to the above question, please explain condition"
                      defaultValue={rowData.mri_yes_laying_pain}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_iud"
                    labelPrompt="Do you have an IUD that may contain copper, or a contraceptive diaphragm?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_iud}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_surgey_vessels"
                    labelPrompt="Have you had any stents, clips or surgery to any of your vessels (carotid artery vascular clamp, coronary stent, aortic clips, IVC filter, coils for blocked arteries)"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_surgey_vessels}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_surgey_vessels == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_yes_surgery_vessels"
                      labelPrompt="If you answered yes to the above question, please indicate what the device is, where on the body the device is located, as well as any relevant information. (e.g. Type of Material/How Long Ago)"
                      defaultValue={rowData.mri_yes_surgery_vessels}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_metal_body"
                    labelPrompt="Do you have metal anywhere else in your body? (spinal rods, dental work, piercings, shrapnel, buckshot, bullets)"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_metal_body}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_metal_body == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_yes_metal_body"
                      labelPrompt="If you answered Yes to the above question, please indicate where on the body the metal is located, as well as any relevant information. (e.g. Type of Material/How Long Ago)"
                      defaultValue={rowData.mri_yes_metal_body}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_unremove_pierce"
                    labelPrompt="Do you have any piercings that can't be removed?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_unremove_pierce}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_unremove_pierce == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_yes_unremove_pierce"
                      labelPrompt="If you answered yes to the above question, state where the piercing(s) are located"
                      defaultValue={rowData.mri_yes_unremove_pierce}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_cerebrospinal_shunt"
                    labelPrompt="Do you have a cerebrospinal fluid (CSF) shunt? (treatment for hydrocephalus or water on the brain)"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_cerebrospinal_shunt}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_tattoo_dyes"
                    labelPrompt="Do you have tattooed eyeliner, tattooed eyebrows, or Bigen hair dye?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_tattoo_dyes}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_tattoo_dyes == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_yes_tats_dyes"
                      labelPrompt="If you currently have a tattoo please type the year in which it was placed below."
                      defaultValue={rowData.mri_yes_tats_dyes}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_prev_surgery"
                    labelPrompt="Have you had any previous surgery?"
                    defaultValue={rowData.mri_prev_surgery}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <FormField
                    inputType="textarea"
                    labelName="mri_surgery_date"
                    labelPrompt="Date of Surgery (mm/dd/yyyy) ex: (09/15/2020)"
                    defaultValue={rowData.mri_surgery_date}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <FormField
                    inputType="textarea"
                    labelName="mri_surgery_details"
                    labelPrompt="Give details and indicate where the surgery took place"
                    defaultValue={rowData.mri_surgery_details}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_medcon_mri"
                    labelPrompt="Have you had any medical condition that has prevented you from completing an MRI exam in the past?"
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={rowData.mri_medcon_mri}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_medcon_mri == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_yes_medcon_mri"
                      labelPrompt="Explain the Yes answer to the previous question"
                      defaultValue={rowData.mri_yes_medcon_mri}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_asthma_allergies"
                    labelPrompt="Do you suffer with asthma or allergies to any medication?"
                    defaultValue={rowData.mri_asthma_allergies}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_asthma_allergies == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_yes_asthma_allergies"
                      labelPrompt="If you answered yes to the previous question, please state which medication(s)"
                      defaultValue={rowData.mri_yes_asthma_allergies}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_transdermal_patch"
                    labelPrompt="Do you have a transdermal medicated patch? (nicotine patch, contraceptive patch, medicated pain relief patch)"
                    defaultValue={rowData.mri_transdermal_patch}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                {rowData.mri_transdermal_patch == "Yes" && (
                  <div className="flex flex-1 flex-row gap-5">
                    <FormField
                      inputType="textarea"
                      labelName="mri_yes_trans_patch"
                      labelPrompt="If you answered yes to the previous question, please state the type of transdermal medicated patch(es)"
                      defaultValue={rowData.mri_yes_trans_patch}
                      labelStyles={labelStyle}
                      inputStyles={inputStyle}
                      onChange={changeHandler}
                      className="flex flex-1"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-row gap-5">
                  <Dropdown
                    labelName="mri_hear_aids_dentures"
                    labelPrompt="Do you have wear a hearing aid or dentures?"
                    defaultValue={rowData.mri_hear_aids_dentures}
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
                <div className="flex flex-1 flex-row gap-5">
                  <FormField
                    inputType="textarea"
                    labelName="mri_notes"
                    labelPrompt="Notes"
                    defaultValue={rowData.mri_notes}
                    labelStyles={labelStyle}
                    inputStyles={inputStyle}
                    onChange={changeHandler}
                    className="flex flex-1"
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
