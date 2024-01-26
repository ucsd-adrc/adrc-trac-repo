import Dropdown from "@/components/ui/dropdown";
import {CHECK_STAFF_CHARACTERISTICS_MAP, CHECK_STATUS_REGISTRY_MAP, ENUM_COMBO_YES_NO_UNKNOWN, ENDPOINTS} from "@/app/constants";
import FormField from "@/components/ui/formfield";
import { useEffect, useState } from "react";
import { getDataByID, useChangeHandler } from "@/lib/functions"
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
            <div className="border p-4 flex flex-col justify-start items-start max-w-4xl space-y-5">
                <div className='flex flex-row gap-10'>
                    <FormField
                        inputType="text"
                        labelName="NAACCR ID"
                        labelPrompt="NAACCR ID"
                        labelStyles="w-[7rem]"
                        defaultValue={registryData.naccid}
                        inputStyles="w-[16rem]"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName="Vip"
                        labelPrompt="Vip"
                        labelStyles="w-[2rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_vip}
                        inputStyles="w-12 text-clip overflow-hidden"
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
                        labelName="ucsdmrn"
                        labelPrompt="UCSD MRN"
                        labelStyles="w-[7rem]"
                        defaultValue={registryData.ucsd_mrn}
                        inputStyles="w-[16rem]"
                        onChange={changeHandler}
                    />
                </div>
            </div>
            {/* Status */}
            <div className='border p-4 flex-col justify-start items-start max-w-4xl space-y-5'>
                <div className='flex flex-row items-center justify-start gap-10'>
                    <Dropdown
                        labelName='Status of Registry Protocol'
                        labelPrompt='Status of Registry Protocol'
                        labelStyles="w-[14rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.status_of_registry_protocol}
                        inputStyles="w-[9rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <div className="flex flex-row justify-start items-center">
                        <label className="w-[10rem]">Enrollment Date:</label>
                        <div>
                            <input type="date" className="square" />
                        </div>
                    </div>
                </div>
                <div className="flex flex-row justify-start items-center">
                    <label className="w-[14rem] mr-2.5">Status Date:</label>
                    <div>
                        <input type="date" className="border square p-1" />
                    </div>
                </div>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='Study Partner'
                        labelPrompt='Study Partner'
                        labelStyles="w-[14rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_study_partner}
                        inputStyles="w-[9rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row'>
                    <FormField
                        inputType="text"
                        labelName="studyParterRegistryId"
                        labelPrompt="ADRCID"
                        labelStyles="w-[14rem]"
                        defaultValue={registryData.demographic_study_partner_registry_id}
                        inputStyles="w-[9rem]"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='Study Partner '
                        labelPrompt='Study Partner is caregiver and agrees to contact for caregiver study'
                        labelStyles="w-[14rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_study_partner}
                        inputStyles="w-[9rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <div className='flex flex-row items-center justify-start gap-10'>
                    <Dropdown
                        labelName='agree to surrogate'
                        labelPrompt='Agree to Surrogate (signed)'
                        labelStyles="w-[14rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_agree_consent_surrogate_signed}
                        inputStyles="w-[9rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <div className="flex flex-row justify-start items-center">
                        <label className="w-[8rem]">Surrogate Date:</label>
                        <div>
                            <input type="date" className="border square p-1" />
                        </div>
                    </div>
                </div>
                <FormField
                    inputType="checkbox"
                    labelName="statusCheckRegistry"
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
            <div className='border p-4 flex-col justify-start items-start max-w-4xl space-y-5'>
                <h1 className='flex flex-row justify-center'>AGREEMENTS</h1>
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='agreeOutSideStudies'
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
                        labelName='agreeExperMeds'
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
                        labelName='agreeAutopsy'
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
                        labelName='agreeEyeDonation'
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
                        labelName='agreeCordDonation'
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
                        labelName='agreeMRI'
                        labelPrompt='Agree to MRI Scan'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.agree_to_mri_scan}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName='mriContraindiction'
                        labelPrompt='MRI contraindiction'
                        labelStyles="w-[10rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.mri_contraindiction}
                        inputStyles="w-[5rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="text"
                    labelName="mriNote"
                    labelPrompt="MRI NOTE:"
                    labelStyles="w-[13rem]"
                    onChange={changeHandler}
                />

                <div className='flex flex-row gap-10'>
                    <Dropdown
                        labelName='agreeLumbarPuncture'
                        labelPrompt='Agree to Lumbar Puncture'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_lumbar_puncture_signed}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName='lpContraindiction'
                        labelPrompt='LP contraindiction'
                        labelStyles="w-[10rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.lp_contraindiction}
                        inputStyles="w-[5rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="text"
                    labelName="lpNote"
                    labelPrompt="LP NOTE:"
                    labelStyles="w-[13rem]"
                    onChange={changeHandler}
                />

                <div className='flex flex-row gap-10'>
                    <Dropdown
                        labelName='agreePetScan'
                        labelPrompt='Agree to PET Scan'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_pet_note}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName='petContraindiction'
                        labelPrompt='PET contraindiction'
                        labelStyles="w-[10rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.pet_contraindiction}
                        inputStyles="w-[5rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="text"
                    labelName="petNote"
                    labelPrompt="PET NOTE:"
                    labelStyles="w-[13rem]"
                    onChange={changeHandler}
                />

                <div className='flex flex-row gap-10'>
                    <Dropdown
                        labelName='agreeSaliva'
                        labelPrompt='Agree to Saliva'
                        labelStyles="w-[13rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.demographic_procedure_agree_consent_saliva}
                        inputStyles="w-[10rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                    <Dropdown
                        labelName='salvContraindiction'
                        labelPrompt='SALV contraindiction'
                        labelStyles="w-[10rem]"
                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                        defaultValue={registryData.salv_contraindiction}
                        inputStyles="w-[5rem] text-clip overflow-hidden"
                        onChange={changeHandler}
                    />
                </div>
                <FormField
                    inputType="text"
                    labelName="salNote"
                    labelPrompt="SAL NOTE:"
                    labelStyles="w-[13rem]"
                    onChange={changeHandler}
                />
                <div className='flex flex-row'>
                    <Dropdown
                        labelName='agreeStool'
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
                        labelName='agreeSkinPunch'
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
                        labelName='agreePWV'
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
                    labelName="consentComment"
                    labelPrompt="General comments about participant's interest and availability in research procedures:"
                    className='flex flex-col'
                    inputStyles='h-full'
                    defaultValue={registryData.demographic_consent_comment}
                    onChange={changeHandler}
                />
            </div>
            <div className='border p-4 flex-col justify-start items-start max-w-4xl space-y-5'>
                <h1 className='flex flex-row justify-center'>DEATH</h1>
                <div className='flex flex-row items-start gap-10'>
                    <div className='flex flex-col justify-start items-start space-y-2'>
                        <div className="flex flex-row justify-start items-center">
                            <label className="w-[14rem]">Date of Death (mm/dd/yyyy):</label>
                            <div>
                                <input type="date" className="ml-3 border square p-1" />
                            </div>
                        </div>
                        <FormField
                            inputType="text"
                            labelName="timeDeath"
                            labelPrompt="Time of Death"
                            labelStyles="w-[14rem]"
                            inputStyles="w-[9.3rem]"
                            defaultValue={registryData.time_died}
                            onChange={changeHandler}
                        />
                        <FormField
                            inputType="text"
                            labelName="causeDeath"
                            labelPrompt="Cause of Death"
                            labelStyles="w-[14rem]"
                            inputStyles="w-[9.3rem]"
                            defaultValue={registryData.cause_of_death}
                            onChange={changeHandler}
                        />
                        <FormField
                            inputType="text"
                            labelName="whereDeath"
                            labelPrompt="Death Location"
                            labelStyles="w-[14rem]"
                            inputStyles="w-[9.3rem]"
                            defaultValue={registryData.where_died}
                            onChange={changeHandler}
                        />
                        <Dropdown
                            labelName='autopsyDone'
                            labelPrompt='Autopsy Done'
                            labelStyles="w-[14rem]"
                            datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                            defaultValue={registryData.autopsy_done}
                            inputStyles="w-[9.3rem] text-clip overflow-hidden"
                            onChange={changeHandler}
                        />
                        <div className="flex flex-row justify-start items-center">
                            <label className="w-[14rem]">Autopsy Letter - Date Sent:</label>
                            <div>
                                <input type="date" className="ml-3 border square p-1" />
                            </div>
                        </div>
                        <div className="flex flex-row justify-start items-center">
                            <label className="w-[14rem]">Sympathy Letter - Date Sent:</label>
                            <div>
                                <input type="date" className="ml-3 border square p-1" />
                            </div>
                        </div>
                        <Dropdown
                            labelName='bodyDonationInterest'
                            labelPrompt='Body Donation Interest'
                            labelStyles="w-[14rem]"
                            datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                            defaultValue={registryData.demographic_procedure_agree_body_donation}
                            inputStyles="w-[9.3rem] text-clip overflow-hidden"
                            onChange={changeHandler}
                        />
                        <FormField
                            inputType="text"
                            labelName="pathID"
                            labelPrompt="PATH ID"
                            labelStyles="w-[14rem]"
                            inputStyles="w-[9.3rem]"
                            defaultValue={registryData.path_id}
                            onChange={changeHandler}
                        />
                        <div className='flex flex-row'>
                            <div className="flex items-center">
                                <label form="nonADRCAutopsy-checkbox" className="text-black w-[15rem]">non-ADRC Autopsy</label>
                                <input id="nonADRCAutopsy-checkbox" type="checkbox" className="form-checkbox square h-5 w-5" />
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col items-center space-y-5'>
                        <FormField
                            inputType="textarea"
                            labelName="deathAutopsyComment"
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