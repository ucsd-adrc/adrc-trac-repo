'use client'
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { ENUM_COMBO_YES_NO_UNKNOWN_MED_HX, ENUM_COMBO_YES_NO_UNKNOWN } from "@/app/constants";
import { MedicalData, DefaultMedicalData } from "@/lib/types";
import { getDataByID, useChangeHandler } from "@/lib/functions";
import { ENDPOINTS } from "@/app/constants";
import { useEffect, useState } from "react";


export function Medical({
    subject_id
  }: {
    subject_id: number
  }){
    const [SubjectMedicalData, setSubjectMedicalData, changeHandler] = useChangeHandler<MedicalData>(
        DefaultMedicalData,
        ENDPOINTS.subject_medical,
        () => {}
      )

    useEffect(() => {
        (async () => {
            const medicalInfo = await getDataByID(
            subject_id, 
            ENDPOINTS.subject_medical, 
            {
                ...DefaultMedicalData,
                subject_id: subject_id
            })

            console.log(medicalInfo[0])
            setSubjectMedicalData(medicalInfo[0])
        })();
        }, [setSubjectMedicalData, subject_id]);

    const dropdownFields = [
        {
          labelName: "ms_stroke",
          labelPrompt: "Stroke",
          defaultValue: "ms_stroke_memo"
        },
        {
          labelName: "ms_cancer",
          labelPrompt: "Cancer",
          defaultValue: "ms_cancer_memo"
        },
        {
          labelName: "ms_diabetes_insulindep",
          labelPrompt: "Diabetes Insulin Dep",
          defaultValue: ""
        },
        {
          labelName: "ms_headtraum_wloss",
          labelPrompt: "Head Injury",
          defaultValue: "ms_trauma_comment"
        },
        {
          labelName: "ms_psychiatric_dx",
          labelPrompt: "Psychiatric Diagnosis",
          defaultValue: "ms_psychiatric_dx_memo"
        },
        {
          labelName: "ms_dementia_dx",
          labelPrompt: "Dementia Diagnosis",
          defaultValue: "ms_dementia_dx_memo"
        },
        {
          labelName: "ms_mci_dx",
          labelPrompt: "MCI Diagnosis",
          defaultValue: "ms_mci_dx_memo"
        },
        // Add more dropdown fields here
      ];

    return (
        <main className="sm:overflow-auto min-w-[640px]">
            <section className="mt-5">
                <h1>Problem List</h1>

                <div className="flex flex-wrap gap-10 p-10">

                    {/* <div className="flex flex-col gap-5"> */}
                        <div id="Condition" className="space-y-5 flex-container">
                            <h2>Conditions</h2>
                            <div className="border border-blue-700 p-5 space-y-5">
                                <div className="flex flex-row gap-8">
                                    <h3 className="pr-20">Condition</h3>
                                    <h3>Yes/No</h3>
                                    <h3>Details</h3>
                                </div>

                                <div className="flex flex-col gap-5">
                                    {dropdownFields.map((field) => (
                                        <div key={field.labelName} className="flex flex-row gap-5">
                                        <Dropdown
                                            labelName={field.labelName}
                                            labelPrompt={field.labelPrompt}
                                            labelStyles="w-[12rem]"
                                            datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN_MED_HX)}
                                            defaultValue={(SubjectMedicalData as any)[field.labelName]}
                                            onChange={changeHandler}
                                            inputStyles="w-12 text-clip overflow-hidden"
                                        />
                                        {field.defaultValue !== "" ? (
                                            <FormField
                                            inputType="text"
                                            labelName={field.defaultValue}
                                            labelPrompt=""
                                            labelStyles="w-[1rem]"
                                            defaultValue={SubjectMedicalData[field.defaultValue as keyof typeof SubjectMedicalData]}
                                            onBlur={changeHandler}
                                            onKeyDown={changeHandler}
                                            />
                                        ) : null}
                                        </div>
                                    ))}       
                                </div>
                            </div> 
                        </div>


                        <div id="Treatments" className="space-y-5 flex-container w-1/2">
                            <h2>Treatments</h2>

                            <div className="border border-blue-700 p-5 space-y-5 h-5/6">
                                <div className="flex flex-row gap-8">
                                    <h3 className="pr-20">Treatment</h3>
                                    <h3>Yes/No</h3>
                                    <h3>Details</h3>
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="ad_disease_modifying"
                                        labelPrompt="Disease Modifying"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={SubjectMedicalData["ad_disease_modifying"]}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="ad_disease_modifying_memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={SubjectMedicalData["ad_disease_modifying_memo"]}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <h4>(i.e. Lecanemab, Donanemab) </h4>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="ad_symptomatic"
                                        labelPrompt="Symptomatic"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={SubjectMedicalData["ad_symptomatic"]}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="ad_symptomatic_memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={SubjectMedicalData["ad_symptomatic_memo"]}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <h4>(i.e. cholinesterase inhibitors, Exeioni, Aricept,...) </h4>
                            </div>
                        </div>
                    {/* </div> */}
                    {/* <div className="flex flex-col gap-5"> */}
                        <div id="Biomarker Contraindications" className="space-y-5 flex-container w-3/7">
                            <h2>Biomarker Contraindications</h2>

                            <div className="border border-blue-700 p-5 space-y-5 h-4/5">
                                <div className="flex flex-row gap-8">
                                    <h3 className="pr-20">Treatment</h3>
                                    <h3>Yes/No</h3>
                                    <h3>Details</h3>
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="procedure_agree_lumbar_puncture_con"
                                        labelPrompt="LP Contraindications"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={SubjectMedicalData["procedure_agree_lumbar_puncture_con"]}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="procedure_agree_consent_lumbar_puncture_note"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={SubjectMedicalData["procedure_agree_consent_lumbar_puncture_note"]}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="procedure_agree_consent_imaging_con"
                                        labelPrompt="MRI Contraindications"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={SubjectMedicalData["procedure_agree_consent_imaging_con"]}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="procedure_agree_consent_imaging_note"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={SubjectMedicalData["procedure_agree_consent_imaging_note"]}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="procedure_agree_consent_amyloid_imaging_con"
                                        labelPrompt="PET Contraindications"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={SubjectMedicalData["procedure_agree_consent_amyloid_imaging_con"]}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="procedure_agree_consent_pet_note"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={SubjectMedicalData["procedure_agree_consent_pet_note"]}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                            </div>
                        </div>


                        <div id="Fammily Hx" className="space-y-5 flex-container w-1/2">
                            <h2>Family Hx</h2>

                            <div className="border border-blue-700 p-5 space-y-5 h-4/5">
                                <Dropdown
                                        labelName="ms_famhxad"
                                        labelPrompt="Family Hx of AD or Dementia?"
                                        labelStyles="w-[15rem]"
                                        className="flex gap-3 w-3/5"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={SubjectMedicalData["ms_famhxad"]}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                <FormField
                                    inputType="text"
                                    labelName="adhx_comment"
                                    labelPrompt="Family Hx Details:"
                                    labelStyles="w-[12rem]"
                                    defaultValue={SubjectMedicalData["adhx_comment"]}
                                    onBlur={changeHandler}
                                    onKeyDown={changeHandler}
                                />
                            </div>
                        </div>
                    {/* </div>   */}
                </div>
            </section> 
        </main>
    );
}