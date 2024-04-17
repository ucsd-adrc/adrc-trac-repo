"use client";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import {
  COMBOS,
} from "@/app/constants";
import { MedicalData, DefaultMedicalData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useChangeHandler, useComboData } from "@/lib/hooks";
import { ENDPOINTS } from "@/app/constants";
import { useEffect, useState, useMemo } from "react";

export function Medical({ subject_id }: { subject_id: number }) {
  const [SubjectMedicalData, setSubjectMedicalData, changeHandler] =
    useChangeHandler<MedicalData>(
      DefaultMedicalData,
      ENDPOINTS.subject_medical,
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

  const ComboTablenames = useMemo(() => [
    COMBOS.yes_no_med_hx,
    COMBOS.yes_no_unknown,
  ], [])

  const COMBO_ENUM_MAP = useComboData(ComboTablenames, true)

  return (
    <main className="sm:overflow-auto min-w-[640px]">
      <div className="my-5 lg:flex rounded">
        <div
          id="Left Condition Block"
          className="bg-white p-4  flex-1 lg:w-1/2 rounded border border-black lg:mr-1"
        >
          <div className="flex flex-row gap-3 mb-3">
            <div className="w-[12rem] text-base font-bold">Condition</div>
            <div className="w-[15rem] text-base font-bold">Yes/No</div>
            <div className=" text-base font-bold ">Details</div>
          </div>

          <div id="Condition List Block" className="flex flex-col gap-9">
            {dropdownFields.map((field) => (
              <div key={field.labelName} className="flex flex-row gap-11">
                <Dropdown
                  labelName={field.labelName}
                  labelPrompt={field.labelPrompt}
                  labelStyles="w-[12rem] text-sm"
                  datalist={COMBO_ENUM_MAP.combo_yes_no_med_hx}
                  defaultValue={(SubjectMedicalData as any)[field.labelName]}
                  onChange={changeHandler}
                  inputStyles="w-52 text-clip overflow-hidden text-sm border shadow-sm"
                />
                {field.defaultValue !== "" ? (
                  <FormField
                    className="flex-1 grid"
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
                    inputStyles="text-sm border shadow-sm"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2">
          <div className="p-4 bg-white rounded border border-black -lg:mt-2 lg:ml-1 lg:mb-2">
            <div className="flex flex-row gap-3 mb-3">
              <div className="w-[16rem] text-base font-bold ">Treatment</div>
              <div className=" w-[8rem] text-base font-bold ">Yes/No</div>
              <div className="text-base font-bold ">Details</div>
            </div>
            <div className=" flex-col gap-3">
              <div className="flex flex-col">
                <div className="flex gap-11">
                  <Dropdown
                    labelName="ad_disease_modifying"
                    labelPrompt="Disease Modifying"
                    labelStyles="w-[16rem] text-sm "
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={SubjectMedicalData["ad_disease_modifying"]}
                    onChange={changeHandler}
                    inputStyles="w-24 text-clip overflow-hidden text-sm border shadow-sm"
                  />
                  <FormField
                    className="flex-1 grid"
                    inputType="text"
                    labelName="ad_disease_modifying_memo"
                    labelPrompt=""
                    labelStyles="w-[1rem]"
                    defaultValue={
                      SubjectMedicalData["ad_disease_modifying_memo"]
                    }
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="text-sm border shadow-sm"
                  />
                </div>
                <div className="text-xs  pl-1">(i.e. Lecanemab, Donanemab)</div>
              </div>
              <div className="flex flex-col">
                <div className="flex gap-11">
                  <Dropdown
                    labelName="ad_symptomatic"
                    labelPrompt="Symptomatic"
                    labelStyles="w-[16rem] text-sm "
                    datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                    defaultValue={SubjectMedicalData["ad_symptomatic"]}
                    onChange={changeHandler}
                    inputStyles="w-24 text-clip overflow-hidden text-sm border shadow-sm"
                  />
                  <FormField
                    className="flex-1 grid"
                    inputType="text"
                    labelName="ad_symptomatic_memo"
                    labelPrompt=""
                    labelStyles="w-[1rem]"
                    defaultValue={SubjectMedicalData["ad_symptomatic_memo"]}
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                    inputStyles="text-sm border shadow-sm"
                  />
                </div>
                <div className="text-xs pl-1 ">
                  (i.e. cholinesterase inhibitors, Exeioni, Aricept, ...)
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white rounded border border-black -lg:mt-2 lg:ml-1 lg:mb-2">
            <div className="flex flex-row gap-3 mb-3">
              <div className="w-[16rem] text-base font-bold ">
                Contraindication Treatment
              </div>
              <div className="w-[8rem] text-base font-bold ">Yes/No</div>
              <div className="text-base font-bold ">Details</div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex gap-11">
                <Dropdown
                  labelName="procedure_agree_lumbar_puncture_con"
                  labelPrompt="LP Contraindications"
                  labelStyles="w-[16rem] text-sm "
                  datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                  defaultValue={
                    SubjectMedicalData["procedure_agree_lumbar_puncture_con"]
                  }
                  onChange={changeHandler}
                  inputStyles="w-24 text-clip overflow-hidden text-sm border shadow-sm"
                />
                <FormField
                  className="flex-1 grid"
                  inputType="text"
                  labelName="procedure_agree_consent_lumbar_puncture_note"
                  labelPrompt=""
                  labelStyles="w-[1rem]"
                  defaultValue={
                    SubjectMedicalData[
                      "procedure_agree_consent_lumbar_puncture_note"
                    ]
                  }
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="text-sm border shadow-sm"
                />
              </div>
              <div className="flex gap-11">
                <Dropdown
                  labelName="procedure_agree_consent_imaging_con"
                  labelPrompt="MRI Contraindications"
                  labelStyles="w-[16rem] text-sm "
                  datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                  defaultValue={
                    SubjectMedicalData["procedure_agree_consent_imaging_con"]
                  }
                  onChange={changeHandler}
                  inputStyles="w-24 text-clip overflow-hidden text-sm border shadow-sm"
                />
                <FormField
                  className="flex-1 grid"
                  inputType="text"
                  labelName="procedure_agree_consent_imaging_note"
                  labelPrompt=""
                  labelStyles="w-[1rem]"
                  defaultValue={
                    SubjectMedicalData["procedure_agree_consent_imaging_note"]
                  }
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="text-sm border shadow-sm"
                />
              </div>
              <div className="flex gap-11">
                <Dropdown
                  labelName="procedure_agree_consent_amyloid_imaging_con"
                  labelPrompt="PET Contraindications"
                  labelStyles="w-[16rem] text-sm "
                  datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                  defaultValue={
                    SubjectMedicalData[
                      "procedure_agree_consent_amyloid_imaging_con"
                    ]
                  }
                  onChange={changeHandler}
                  inputStyles="w-24 text-clip overflow-hidden text-sm border shadow-sm"
                />
                <FormField
                  className="flex-1 grid"
                  inputType="text"
                  labelName="procedure_agree_consent_pet_note"
                  labelPrompt=""
                  labelStyles="w-[1rem]"
                  defaultValue={
                    SubjectMedicalData["procedure_agree_consent_pet_note"]
                  }
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  inputStyles="text-sm border shadow-sm"
                />
              </div>
            </div>
          </div>

          <div className="p-4 bg-white rounded border border-black -lg:mt-2 lg:ml-1">
            <div className="w-[12rem] text-base font-bold mb-3 ">
              Family Hx
            </div>
            <div className="flex flex-col gap-3">
              <Dropdown
                labelName="ms_famhxad"
                labelPrompt="Family Hx of AD or Dementia?"
                labelStyles="w-[16rem] text-sm "
                datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
                defaultValue={SubjectMedicalData["ms_famhxad"]}
                onChange={changeHandler}
                inputStyles="text-clip overflow-hidden text-sm border shadow-sm"
              />
              <FormField
                inputType="text"
                labelName="adhx_comment"
                labelPrompt="Family Hx Details:"
                labelStyles="w-[16rem] text-sm "
                defaultValue={SubjectMedicalData["adhx_comment"]}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                inputStyles="text-sm border shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
