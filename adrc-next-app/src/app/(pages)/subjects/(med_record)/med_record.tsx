"use client";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import {
  ENUM_COMBO_YES_NO_UNKNOWN_MED_HX,
  ENUM_COMBO_YES_NO_UNKNOWN,
} from "@/app/constants";
import { MedicalData, DefaultMedicalData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useChangeHandler } from "@/lib/hooks";
import { ENDPOINTS } from "@/app/constants";
import { useEffect, useState } from "react";

export function Medical({ subject_id }: { subject_id: number }) {
  const [SubjectMedicalData, setSubjectMedicalData, changeHandler] =
    useChangeHandler<MedicalData>(
      DefaultMedicalData,
      ENDPOINTS.subject_medical,
      () => {}
    );

  useEffect(() => {
    (async () => {
      const medicalInfo = await getDataByID(
        subject_id,
        ENDPOINTS.subject_medical,
        {
          ...DefaultMedicalData,
          subject_id: subject_id,
        }
      );

      setSubjectMedicalData(medicalInfo[0]);
    })();
  }, [setSubjectMedicalData, subject_id]);

  const dropdownFields = [
    {
      labelName: "ms_stroke",
      labelPrompt: "Stroke",
      defaultValue: "ms_stroke_memo",
    },
    {
      labelName: "ms_cancer",
      labelPrompt: "Cancer",
      defaultValue: "ms_cancer_memo",
    },
    {
      labelName: "ms_diabetes_insulindep",
      labelPrompt: "Diabetes Insulin Dep",
      defaultValue: "",
    },
    {
      labelName: "ms_headtraum_wloss",
      labelPrompt: "Head Injury",
      defaultValue: "ms_trauma_comment",
    },
    {
      labelName: "ms_psychiatric_dx",
      labelPrompt: "Psychiatric Diagnosis",
      defaultValue: "ms_psychiatric_dx_memo",
    },
    {
      labelName: "ms_dementia_dx",
      labelPrompt: "Dementia Diagnosis",
      defaultValue: "ms_dementia_dx_memo",
    },
    {
      labelName: "ms_mci_dx",
      labelPrompt: "MCI Diagnosis",
      defaultValue: "ms_mci_dx_memo",
    },
    // Add more dropdown fields here
  ];

  return (
    <main className="sm:overflow-auto min-w-[640px]">
      {/* <section className="my-5"> */}

      <div className="my-5 flex bg-blue rounded max-w-full">
        {/* Condition left block */}
        <div
          id="Left Condition Block"
          className="pt-5 px-5 flex-container max-w-full"
        >
          {/* Condition title list */}
          <div className="flex flex-row gap-3 mb-3">
            <div className="w-[12rem] text-base font-bold text-white">Condition</div>
            <div className="w-[15rem] text-base font-bold text-white">Yes/No</div>
            <div className=" text-base font-bold text-white">Details</div>
          </div>

          <div id="Condition List Block" className="flex flex-col gap-6">
            {dropdownFields.map((field) => (
              <div key={field.labelName} className="flex flex-row gap-4">
                <Dropdown
                  labelName={field.labelName}
                  labelPrompt={field.labelPrompt}
                  labelStyles="w-[12rem] text-sm text-white"
                  datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN_MED_HX)}
                  defaultValue={(SubjectMedicalData as any)[field.labelName]}
                  onChange={changeHandler}
                  inputStyles="w-52 text-clip overflow-hidden text-sm"
                />
                {field.defaultValue !== "" ? (
                  <FormField
                    inputType="text"
                    labelName={field.defaultValue}
                    labelPrompt=""
                    labelStyles="w-[1rem] text-sm"
                    defaultValue={
                      SubjectMedicalData[
                        field.defaultValue as keyof typeof SubjectMedicalData
                      ]
                    }
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="text-sm"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* <div className="border-l-2 "></div> */}

        {/* Right side Block */}
        <div className=" p-5 flex-container max-w-full">
            {/* Treatment Section */}
          <div className="flex flex-row gap-3 mb-3">
            <div className="w-[16rem] text-base font-bold text-white">Treatment</div>
            <div className=" w-[8rem] text-base font-bold text-white">Yes/No</div>
            <div className="text-base font-bold text-white">Details</div>
          </div>
          <div className="flex flex-col gap-3">
            {/* Disease Modifying */}
            <div className="flex flex-col">
              <div className="flex flex-row gap-4">
                <Dropdown
                  labelName="ad_disease_modifying"
                  labelPrompt="Disease Modifying"
                  labelStyles="w-[16rem] text-sm text-white"
                  datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                  defaultValue={SubjectMedicalData["ad_disease_modifying"]}
                  onChange={changeHandler}
                  inputStyles="w-24 text-clip overflow-hidden text-sm"
                />
                <FormField
                  inputType="text"
                  labelName="ad_disease_modifying_memo"
                  labelPrompt=""
                  labelStyles="w-[1rem]"
                  defaultValue={SubjectMedicalData["ad_disease_modifying_memo"]}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="text-sm"
                />
              </div>
              <div className="text-xs text-gray-500 pl-1 text-white">
                (i.e. Lecanemab, Donanemab)
              </div>
            </div>
            {/* Symptomatic */}
            <div className="flex flex-col">
              <div className="flex flex-row gap-4">
                <Dropdown
                  labelName="ad_symptomatic"
                  labelPrompt="Symptomatic"
                  labelStyles="w-[16rem] text-sm text-white"
                  datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                  defaultValue={SubjectMedicalData["ad_symptomatic"]}
                  onChange={changeHandler}
                  inputStyles="w-24 text-clip overflow-hidden text-sm"
                />
                <FormField
                  inputType="text"
                  labelName="ad_symptomatic_memo"
                  labelPrompt=""
                  labelStyles="w-[1rem]"
                  defaultValue={SubjectMedicalData["ad_symptomatic_memo"]}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="text-sm"
                />
              </div>
              <div className="text-xs text-gray-500 pl-1 text-white">
                (i.e. cholinesterase inhibitors, Exeioni, Aricept, ...)
              </div>
            </div>
          </div>


          {/* Contraindication Section */}
          <div className="flex flex-row gap-3 pt-5 mb-3">
            <div className="w-[16rem] text-base font-bold text-white">
              Contraindication Treatment
            </div>
            <div className="w-[8rem] text-base font-bold text-white">Yes/No</div>
            <div className="text-base font-bold text-white">Details</div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-row gap-4">
              <Dropdown
                labelName="procedure_agree_lumbar_puncture_con"
                labelPrompt="LP Contraindications"
                labelStyles="w-[16rem] text-sm text-white"
                datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                defaultValue={
                  SubjectMedicalData["procedure_agree_lumbar_puncture_con"]
                }
                onChange={changeHandler}
                inputStyles="w-24 text-clip overflow-hidden text-sm"
              />
              <FormField
                inputType="text"
                labelName="procedure_agree_consent_lumbar_puncture_note"
                labelPrompt=""
                labelStyles="w-[1rem] flex-wrap"
                defaultValue={
                  SubjectMedicalData[
                    "procedure_agree_consent_lumbar_puncture_note"
                  ]
                }
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="text-sm"
              />
            </div>
            <div className="flex flex-row gap-4">
              <Dropdown
                labelName="procedure_agree_consent_imaging_con"
                labelPrompt="MRI Contraindications"
                labelStyles="w-[16rem] text-sm text-white"
                datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                defaultValue={
                  SubjectMedicalData["procedure_agree_consent_imaging_con"]
                }
                onChange={changeHandler}
                inputStyles="w-24 text-clip overflow-hidden text-sm"
              />
              <FormField
                inputType="text"
                labelName="procedure_agree_consent_imaging_note"
                labelPrompt=""
                labelStyles="w-[1rem]"
                defaultValue={
                  SubjectMedicalData["procedure_agree_consent_imaging_note"]
                }
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="text-sm"
              />
            </div>
            <div className="flex flex-row gap-4">
              <Dropdown
                labelName="procedure_agree_consent_amyloid_imaging_con"
                labelPrompt="PET Contraindications"
                labelStyles="w-[16rem] text-sm text-white"
                datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                defaultValue={
                  SubjectMedicalData[
                    "procedure_agree_consent_amyloid_imaging_con"
                  ]
                }
                onChange={changeHandler}
                inputStyles="w-24 text-clip overflow-hidden text-sm"
              />
              <FormField
                inputType="text"
                labelName="procedure_agree_consent_pet_note"
                labelPrompt=""
                labelStyles="w-[1rem]"
                defaultValue={
                  SubjectMedicalData["procedure_agree_consent_pet_note"]
                }
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="text-sm"
              />
            </div>
          </div>

          {/* Family Hx Section */}
          <div className="w-[12rem] text-base font-bold pt-5 mb-3 text-white">Family Hx</div>
          <div className="flex flex-col gap-3">
            <Dropdown
              labelName="ms_famhxad"
              labelPrompt="Family Hx of AD or Dementia?"
              labelStyles="w-[16rem] text-sm text-white"
              className="flex gap-3 w-3/5"
              datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
              defaultValue={SubjectMedicalData["ms_famhxad"]}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden text-sm"
            />
            <FormField
              inputType="text"
              labelName="adhx_comment"
              labelPrompt="Family Hx Details:"
              labelStyles="w-[16rem] text-sm text-white"
              defaultValue={SubjectMedicalData["adhx_comment"]}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              inputStyles="text-sm"
            />
          </div>
        </div>
      </div>
      {/* </section> */}
    </main>
  );
}
