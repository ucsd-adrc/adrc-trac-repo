import { useMemo } from "react";
import React from "react";

import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { useComboData } from "@/lib/hooks";
import { COMBOS } from "@/app/constants";

export const MRINotePopUp: React.FC<{
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
}> = ({ changeHandler }) => {
  const ComboTablenames = useMemo(() => [COMBOS.yes_no_unknown], []);
  const COMBO_ENUM_MAP = useComboData(ComboTablenames);

  const labelStyle = "w-[40rem] text-sm mr-2";
  const inputStyle = "w-50 overflow-ellipsis text-sm border shadow-sm";
  return (
    <div className="flex w-fit flex-col items-center gap-3 rounded-md bg-[#DCD2B4]">
      <div className="flex max-h-[60vh] flex-col gap-3 overflow-y-scroll rounded border border-black bg-white p-4">
        <div className="flex flex-row gap-5">
          <Dropdown
            labelName="have_pacemaker"
            labelPrompt="Do you have a heart pacemaker?"
            labelStyles={labelStyle}
            defaultValue="No"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            inputStyles={inputStyle}
            className="flex flex-1"
            onChange={changeHandler}
            byID
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_pacemaker"
            labelPrompt="If you answered Yes to the above question, please indicate where on the body the device is located, as well as any relevant information. (e.g. Type of Material/How Long Ago)"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            onBlur={changeHandler}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="metal_head"
            labelPrompt="Is there a possibility of metal in your head?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="metal_head_yes"
            labelPrompt="If you answered Yes to the above question, please indicate any relevant Information. (e.g. Type of Material/How Long Ago)"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="metal_eyes"
            labelPrompt="Is there the possibility of metal in your eyes or have you ever needed an eyewash having worked with metals?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
            onChange={changeHandler}
          />
        </div>

        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="implanted_metal_devices"
            labelPrompt="Do you have an implanted metal device? (cochlear implant, metal ear tubes. tens unit, bone simulator, insulin or other medication pump, automatic defibrillator, internal pacing wires)"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_metal_implants"
            labelPrompt="If you answered Yes to the above question, please indicate what the device is, where on the body the device is located, as well as any relevant information. (e.g. Type of Material/How Long Ago)"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="metal_dental"
            labelPrompt="Have you had any metallic dental implants (posts, crowns) within the past 6 weeks?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="bone_joint_surg"
            labelPrompt="Have you had any bone, tendon, spine, or joint surgery in the last 6 weeks?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="weight_req"
            labelPrompt="Do you weigh more than 300 lbs (135kg)?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="pregnant"
            labelPrompt="Is there any possibility that you may be pregnant?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="claustrophobia"
            labelPrompt="Do you suffer with claustrophobia?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="med_prob_laying"
            labelPrompt="Do you have any medical problems when you lie flat on your back? (breathing problems, back pain, nausea)"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_laying_pain"
            labelPrompt="If you answered yes to the above question, please explain condition"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="iud"
            labelPrompt="Do you have an IUD that may contain copper, or a contraceptive diaphragm?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="surgey_vessels"
            labelPrompt="Have you had any stents, clips or surgery to any of your vessels (carotid artery vascular clamp, coronary stent, aortic clips, IVC filter, coils for blocked arteries)"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_surgery_vessels"
            labelPrompt="If you answered yes to the above question, please indicate what the device is, where on the body the device is located, as well as any relevant information. (e.g. Type of Material/How Long Ago)"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="metal_body"
            labelPrompt="Do you have metal anywhere else in your body? (spinal rods, dental work, piercings, shrapnel, buckshot, bullets)"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_metal_body"
            labelPrompt="If you answered Yes to the above question, please indicate where on the body the metal is located, as well as any relevant information. (e.g. Type of Material/How Long Ago)"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="unremove_pierce"
            labelPrompt="Do you have any piercings that can't be removed?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_unremove_pierce"
            labelPrompt="If you answered yes to the above question, state where the piercing(s) are located"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="cerebrospinal_shunt"
            labelPrompt="Do you have a cerebrospinal fluid (CSF) shunt? (treatment for hydrocephalus or water on the brain)"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="tattoo_dyes"
            labelPrompt="Do you have tattooed eyeliner, tattooed eyebrows, or Bigen hair dye?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_tats_dyes"
            labelPrompt="If you currently have a tattoo please type the year in which it was placed below."
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="prev_surgery"
            labelPrompt="Have you had any previous surgery?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="surgery_date"
            labelPrompt="Date of Surgery (mm/dd/yyyy) ex: (09/15/2020)"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="surgery_details"
            labelPrompt="Give details and indicate where the surgery took place"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="medcon_mri"
            labelPrompt="Have you had any medical condition that has prevented you from completing an MRI exam in the past?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_medcon_mri"
            labelPrompt="Explain the Yes answer to the previous question"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="asthma_allergies"
            labelPrompt="Do you suffer with asthma or allergies to any medication?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_asthma_allergies"
            labelPrompt="If you answered yes to the previous question, please state which medication(s)"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="transdermal_patch"
            labelPrompt="Do you have a transdermal medicated patch? (nicotine patch, contraceptive patch, medicated pain relief patch)"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName="yes_trans_patch"
            labelPrompt="If you answered yes to the previous question, please state the type of transdermal medicated patch(es)"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <Dropdown
            labelName="hear_aids_dentures"
            labelPrompt="Do you have wear a hearing aid or dentures?"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
        <div className="flex flex-1 flex-row gap-5">
          <FormField
            inputType="textarea"
            labelName=""
            labelPrompt="Notes"
            labelStyles={labelStyle}
            inputStyles={inputStyle}
            className="flex flex-1"
          />
        </div>
      </div>
    </div>
  );
};
