import Dropdown from "@/components/ui/dropdown";
import {CHECK_STAFF_CHARACTERISTICS_MAP, CHECK_STATUS_REGISTRY_MAP, CHECK_STATUS_REGISTRY_NON_ADRC_AUTOPSY_MAP, ENUM_COMBO_YES_NO_UNKNOWN, ENDPOINTS} from "@/app/constants";
import FormField from "@/components/ui/formfield";
import { useEffect, useState } from "react";
import { getDataByID} from "@/lib/functions"
import { useChangeHandler } from "@/lib/hooks";
import React from "react";
import { DefaultRegistryInfoData, RegistryInfoData } from "@/lib/types";

export default function Registry({
    subjectID,
  }: {
    subjectID: number;
  }) {
    const [registryData, setRegistryData, changeHandler] = useChangeHandler<RegistryInfoData>(
        DefaultRegistryInfoData,
        ENDPOINTS.subject_registry,
        () => {}
    )

    useEffect(() => {
        (async () => {
          const regInfo = await getDataByID(
            subjectID, 
            ENDPOINTS.subject_registry, 
            {
              ...DefaultRegistryInfoData,
              subject_id: subjectID
            })
          setRegistryData(regInfo[0])
        })();
      }, [setRegistryData, subjectID]);

    return (
        <div className="p-10" key={registryData.id}>
            <div className="flex flex-col items-center justify-center">
                <h1 className="text-3xl font-bold mb-6">REGISTRY PROFILE</h1>
            </div>
            {/*// Registry Information Section*/}
            <div className="border p-4 flex flex-col justify-start items-start max-w-8xl space-y-5">
                <div className='flex flex-row gap-10'>
                    <FormField
                        inputType="text"
                        labelName="naccid"
                        labelPrompt="NAACCR ID"
                        labelStyles="w-[7rem]"
                        defaultValue={registryData.naccid}
                        inputStyles="w-[16rem]"
                        onChange={changeHandler}
                    />
                </div>
                <div className='space-y-5'>
                    <FormField
                        inputType="text"
                        labelName="guid"
                        labelPrompt="GUID"
                        labelStyles="w-[7rem]"
                        defaultValue={registryData.guid}
                        inputStyles="w-[16rem]"
                        onChange={changeHandler}
                    />
                    <FormField
                        inputType="text"
                        labelName="ucsd_mrn"
                        labelPrompt="UCSD MRN"
                        labelStyles="w-[7rem]"
                        defaultValue={registryData.ucsd_mrn}
                        inputStyles="w-[16rem]"
                        onChange={changeHandler}
                    />
                </div>
            </div>
            {/* Status */}
            <div className='border p-4 flex-col justify-start items-start max-w-8xl space-y-5'>
                <div className='flex flex-row items-center justify-start gap-10'>
                    <Dropdown
                        labelName='status_of_registry_protocol'
                        labelPrompt='Status of Registry Protocol'
                        labelStyles="w-[14rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.status_of_registry_protocol}
                        inputStyles="w-[9rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <div className="flex flex-row justify-start gap-10">
                        <FormField
                            inputType="date"
                            labelName="enrollment_date"
                            labelPrompt="Enrollment Date"
                            labelStyles="w-[12rem]"
                            defaultValue={registryData.enrollment_date}
                            inputStyles="w-[10rem]"
                            onBlur={changeHandler}
                            onChange={changeHandler}
                            onKeyDown={changeHandler}
                        />
                        <div className="flex flex-row justify-start">
                        <FormField
                            inputType="date"
                            labelName="status_date"
                            labelPrompt="Status Date"
                            labelStyles="w-[13rem]"
                            defaultValue={registryData.status_date}
                            inputStyles="w-[10rem]"
                            onBlur={changeHandler}
                            onChange={changeHandler}
                            onKeyDown={changeHandler}
                        />
                    </div>
                    </div>
                </div>
                <div className='flex flex-row justify-start gap-10'>
                    <Dropdown
                        labelName='demographic_study_partner'
                        labelPrompt='Study Partner'
                        labelStyles="w-[14rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_study_partner}
                        inputStyles="w-[9rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <FormField
                        inputType="text"
                        labelName="demographic_study_partner_registry_id"
                        labelPrompt="Sudy Partner ADRCID"
                        labelStyles="w-[12rem]"
                        defaultValue={registryData.demographic_study_partner_registry_id}
                        inputStyles="w-[10rem]"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName='demographic_study_partner'
                        labelPrompt='Study Partner is caregiver and agrees to contact for caregiver study'
                        labelStyles="w-[14rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_study_partner}
                        inputStyles="w-[9rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                
            </div>
                
                <div className='border p-4 flex-col justify-start items-start max-w-8xl space-y-5'>
                <div className='flex flex-row justify-start gap-10'>
                    <Dropdown
                        labelName='demographic_agree_consent_surrogate_signed'
                        labelPrompt='Agree to Surrogate (signed)'
                        labelStyles="w-[14rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_agree_consent_surrogate_signed}
                        inputStyles="w-[9rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <div className="flex flex-row justify-start items-center">
                        <FormField
                            inputType="date"
                            labelName="surrogate_date"
                            labelPrompt="Surrogate Date"
                            labelStyles="w-[12rem]"
                            defaultValue={registryData.surrogate_date}
                            inputStyles="w-[10rem]"
                            onBlur={changeHandler}
                            onChange={changeHandler}
                            onKeyDown={changeHandler}
                        />
                    </div>
                </div>
                <FormField
                    inputType="text"
                    labelName="surrogate_name"
                    labelPrompt="Surrogate Name:"
                    labelStyles="w-[14rem]"
                />
                <FormField
                    inputType="checkbox"
                    labelName="status_of_registry_protocol"
                    labelPrompt=""
                    inputStyles=""
                    checkOptionsMap={CHECK_STATUS_REGISTRY_MAP({
                        is_homebound: registryData.consents_homebound,
                        is_notransportation: registryData.demographic_access_to_transportation,
                        is_agree_to_release_address: registryData.demographic_agree_to_release_address_to_driver,
                    })}
                    className="grid gap-5 w-max -mt-3"
                    onChange={changeHandler}
                />
                </div>
            {/* Agreement */}
            <div className='border p-4 flex-col justify-start items-start max-w-8xl space-y-5'>
                <h1 className='flex flex-row justify-center'>AGREEMENTS</h1>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='demographic_agree_outside_contact'
                        labelPrompt='Agree to Outside Studies'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_agree_outside_contact}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='demographic_procedure_agree_experimental_medication'
                        labelPrompt='Agree to Exper Meds'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_experimental_medication}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_autopsy_signed'
                        labelPrompt='Agree to Autopsy'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_autopsy_signed}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='demographic_procedure_consent_autopsy_eyes'
                        labelPrompt='Agree to Eye Donation'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_consent_autopsy_eyes}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='demographic_procedure_consent_autopsy_chord'
                        labelPrompt='Agree to Cord Donation'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_consent_autopsy_chord}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row gap-10'>
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_imaging_signed'
                        labelPrompt='Agree to MRI Scan'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_imaging_signed}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_imaging_con'
                        labelPrompt='MRI contraindication'
                        labelStyles="w-[10rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_imaging_con}
                        inputStyles="w-[5rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="text"
                    labelName="demographic_procedure_agree_consent_imaging_note"
                    labelPrompt="MRI NOTE:"
                    defaultValue={registryData.demographic_procedure_agree_consent_imaging_note}
                    labelStyles="w-[13rem]"
                    onChange={changeHandler}
                />

                <div className='flex flex-row gap-10'>
                    <Dropdown
                        labelName='demographic_procedure_agree_lumbar_puncture_signed'
                        labelPrompt='Agree to Lumbar Puncture'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_lumbar_puncture_signed}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName='demographic_procedure_agree_lumbar_puncture_con'
                        labelPrompt='LP contraindiaction'
                        labelStyles="w-[10rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_lumbar_puncture_con}
                        inputStyles="w-[5rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="text"
                    labelName="demographic_procedure_agree_consent_lumbar_puncture_note"
                    labelPrompt="LP NOTE:"
                    labelStyles="w-[13rem]"
                    defaultValue={registryData.demographic_procedure_agree_consent_lumbar_puncture_note}
                    onChange={changeHandler}
                />

                <div className='flex flex-row gap-10'>
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_amyloid_imaging'
                        labelPrompt='Agree to PET Scan'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_amyloid_imaging}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelPrompt='PET contraindication'
                        labelName='demographic_procedure_agree_consent_amyloid_imaging_con'
                        labelStyles="w-[10rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_amyloid_imaging_con}
                        inputStyles="w-[5rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="text"
                    labelName="demographic_procedure_agree_consent_pet_note"
                    labelPrompt="PET NOTE:"
                    labelStyles="w-[13rem]"
                    defaultValue={registryData.demographic_procedure_agree_consent_pet_note}
                    onChange={changeHandler}
                />

                <div className='flex flex-row gap-10'>
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_saliva'
                        labelPrompt='Agree to Saliva'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_saliva}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_saliva_con'
                        labelPrompt='SALV contraindiction'
                        labelStyles="w-[10rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_saliva_con}
                        inputStyles="w-[5rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="text"
                    labelName="demographic_procedure_agree_consent_saliva_note"
                    labelPrompt="SAL NOTE:"
                    labelStyles="w-[13rem]"
                    defaultValue={registryData.demographic_procedure_agree_consent_saliva_note}
                    onChange={changeHandler}
                />
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_stool'
                        labelPrompt='Agree to Stool'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_stool}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_skin_punch'
                        labelPrompt='Agree to SkinPunch'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_skin_punch}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='demographic_procedure_agree_consent_tcd_pwv'
                        labelPrompt='Agree to PWV'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_tcd_pwv}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="textarea"
                    labelName="demographic_consent_comment"
                    labelPrompt="General comments about participant's interest and availability in research procedures:"
                    className='flex flex-col'
                    inputStyles='h-full'
                    defaultValue={registryData.demographic_consent_comment}
                    onChange={changeHandler}
                />
            </div>
            <div className='border p-4 flex-col justify-start items-start max-w-8xl space-y-5'>
                <h1 className='flex flex-row justify-center'>DEATH</h1>
                <div className='flex flex-row items-start gap-10'>
                    <div className='flex flex-col justify-start items-start space-y-2'>
                        <div className="flex flex-row justify-start items-center">
                            <FormField
                                inputType="date"
                                labelName="dod"
                                labelPrompt="Date of Death (mm/dd/yyyy)"
                                labelStyles="w-[14rem]"
                                className=""
                                defaultValue={registryData.dod}
                                onBlur={changeHandler}
                                onChange={changeHandler}
                                onKeyDown={changeHandler}
                            />
                        </div>
                        <FormField
                            inputType="text"
                            labelName="time_died"
                            labelPrompt="Time of Death"
                            labelStyles="w-[14rem]"
                            inputStyles="w-[9.3rem]"
                            defaultValue={registryData.time_died}
                            onChange={changeHandler}
                        />
                        <FormField
                            inputType="text"
                            labelName="cause_of_death"
                            labelPrompt="Cause of Death"
                            labelStyles="w-[14rem]"
                            inputStyles="w-[9.3rem]"
                            defaultValue={registryData.cause_of_death}
                            onChange={changeHandler}
                        />
                        <FormField
                            inputType="text"
                            labelName="where_died"
                            labelPrompt="Death Location"
                            labelStyles="w-[14rem]"
                            inputStyles="w-[9.3rem]"
                            defaultValue={registryData.where_died}
                            onChange={changeHandler}
                        />
                        <Dropdown
                            labelName='autopsy'
                            labelPrompt='Autopsy Done'
                            labelStyles="w-[14rem]"
                            datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                            defaultValue={registryData.autopsy}
                            inputStyles="w-[9.3rem] text-clip overflow-hidden"
                            onChange={changeHandler}
                        />
                        <div className="flex flex-row justify-start items-center">
                            <FormField
                                inputType="date"
                                labelName="autopsy_letter_date_sent"
                                labelPrompt="Autopsy Letter - Date Sent:"
                                labelStyles="w-[14rem]"
                                className=""
                                defaultValue={registryData.autopsy_letter_date_sent}
                                onBlur={changeHandler}
                                onChange={changeHandler}
                                onKeyDown={changeHandler}
                            />
                        </div>
                        <div className="flex flex-row justify-start items-center">
                            <FormField
                                inputType="date"
                                labelName="sympathy_letter_date_sent"
                                labelPrompt="Sympathy Letter - Date Sent:"
                                labelStyles="w-[14rem]"
                                className=""
                                defaultValue={registryData.sympathy_letter_date_sent}
                                onBlur={changeHandler}
                                onChange={changeHandler}
                                onKeyDown={changeHandler}
                            />
                        </div>
                        <Dropdown
                            labelName='demographic_procedure_agree_body_donation'
                            labelPrompt='Body Donation Interest'
                            labelStyles="w-[14rem]"
                            datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                            defaultValue={registryData.demographic_procedure_agree_body_donation}
                            inputStyles="w-[9.3rem] text-clip overflow-hidden"
                            onChange={changeHandler}
                        />
                        <FormField
                            inputType="text"
                            labelName="path_id"
                            labelPrompt="PATH ID"
                            labelStyles="w-[14rem]"
                            inputStyles="w-[9.3rem]"
                            defaultValue={registryData.path_id}
                            onChange={changeHandler}
                        />
                        <div className='flex flex-row'>
                            <div className="flex items-center">
                                <FormField
                                    inputType="checkbox"
                                    labelName="non_adc_autopsy"
                                    labelPrompt=""
                                    inputStyles=""
                                    checkOptionsMap={CHECK_STATUS_REGISTRY_NON_ADRC_AUTOPSY_MAP({
                                        is_non_adc_autopsy: registryData.non_adc_autopsy,
                                    })}
                                    className="grid gap-5 w-max -mt-3"
                                    onChange={changeHandler}
                                />
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col items-center space-y-5'>
                        <FormField
                            inputType="textarea"
                            labelName="death_autopsy_notes"
                            labelPrompt="Death/Autopsy Notes"
                            labelStyles='font-bold'
                            className='flex flex-col items-center justify-center'
                            inputStyles='min-h-[14.5rem] w-[27rem] mt-[1rem]'
                            defaultValue={registryData.death_autopsy_notes}
                            onChange={changeHandler}
                        />
                        <button className="bg-white text-black font-semibold py-3 w-[12rem] border border-gray-400 rounded shadow">
                            Print Autopsy Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}