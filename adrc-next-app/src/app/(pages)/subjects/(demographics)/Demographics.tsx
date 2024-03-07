'use client'
import React, { useEffect, useMemo } from 'react';
import { ENUM_GENDER_OPTIONS, ENUM_YES_NO_SELECT, ENUM_MARITAL_STATUS, ENUM_RACE, ENUM_VETERAN_STATUS, ENUM_LANGUAGE, ENUM_PROFICIENCY_OF_LANGUAGE, ENUM_HANDEDNESS, ENUM_YES_NO_DECLINE, ENUM_COUNTRY_ORIGIN, COMBOS } from '@/app/constants';
import { ENDPOINTS } from '@/app/constants';
import Dropdown from '@/components/ui/dropdown';
import { DefaultSubjectDemographics, SubjectDemographicsData } from '@/lib/types';
import { useChangeHandler, useComboData } from '@/lib/hooks';
import { getDataByID } from '@/lib/functions';
import FormField from '@/components/ui/formfield';

// Not sure if we need, basing off picture in issue 76
// function UCSDInfo() {
//   return (
//     <div className="w-1/4 p-4">
//       <h2 className="font-bold text-sm mb-2">Pertinent to UCSD</h2>

//       <div className="mb-2 flex flex-row items-center">
//         <label className="w-1/3 text-sm pr-2">UCSD Medical Record Number:</label>
//         <input type="text" className="border rounded p-1 w-2/3 text-sm" />
//       </div>

//       <div className="mb-2 flex flex-row items-center">
//         <label className="w-1/3 text-sm pr-2">UCSD Billing Pt. Number:</label>
//         <input type="text" className="border rounded p-1 w-2/3 text-sm" />
//       </div>

//       <div className="mb-2 flex flex-row items-center">
//         <label className="w-1/3 text-sm pr-2">UCSD Billing Expiration Date:</label>
//         <input type="date" className="border rounded p-1 w-2/3 text-sm" />
//       </div>
//     </div>
//   );
// }

export function Demographics({subjectID}: {
  subjectID: number
}
) {
  const [subjectDemographicData, setSubjectDemData, changeHandler] = useChangeHandler<SubjectDemographicsData>(
    DefaultSubjectDemographics,
    ENDPOINTS.subject_demographic,
    () => {}
  )

  useEffect(() => {
    (async () => {
      const subjectDem = await getDataByID(
        subjectID, 
        ENDPOINTS.subject_demographic, 
        DefaultSubjectDemographics
      )
      setSubjectDemData(subjectDem[0])
    })();
  }, [setSubjectDemData, subjectID]);

  const comboTableNames = useMemo(() => ([
    COMBOS.sex_at_birth,
    COMBOS.gender,
    COMBOS.marital,
    COMBOS.handedness,
    COMBOS.yes_no_unknown,
    COMBOS.race,
    COMBOS.yes_no_decline,
    COMBOS.country_origin,
    COMBOS.language,
    COMBOS.language_degree
  ]), [])
  const COMBO_ENUM_MAP = useComboData(comboTableNames)

  const age = new Date().getFullYear() - (subjectDemographicData.dob ? new Date(subjectDemographicData.dob).getFullYear(): new Date().getFullYear())
  console.log(age)

  console.log(subjectDemographicData)
  return (
    <div className="p-20 space-y-5">

      <div className="flex space-x-5">
        <div className="p-4 w-1/3">
          <h2 className="font-bold text-lg mb-4">General Demographics</h2>
          <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
            <FormField
              inputType="date"
              labelName="dob"
              labelPrompt="DOB:"
              labelStyles={"w-[9rem]"}
              defaultValue={subjectDemographicData.dob}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
            />
          </div>
          <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
            <FormField
              inputType="text"
              labelName="age"
              labelPrompt="Age:"
              labelStyles={"w-[6rem]"}
              inputStyles={"w-[6.5rem] mr-2.5"}
              defaultValue={age}
              onChange={changeHandler}
              onBlur={changeHandler}
            />
            <Dropdown
              labelName="gender"
              labelPrompt="Gender:"
              labelStyles="w-[3rem]"
              datalist={COMBO_ENUM_MAP.combo_demographic_gender}
              defaultValue={subjectDemographicData.demographic_gender}
              onChange={changeHandler}
              inputStyles="w-24 text-clip overflow-hidden"
            />
          </div>
          <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
            <Dropdown
              labelName="demographic_marital_status_combo"
              labelPrompt="Marital Status"
              labelStyles="w-[9rem]"
              datalist={COMBO_ENUM_MAP.combo_demographic_marital_status}
              defaultValue={subjectDemographicData.demographic_marital_status_combo}
              onChange={changeHandler}
              inputStyles="w-[18.5rem] text-clip overflow-hidden"
            />
          </div>
          <div className="mb-4 flex flex-row flex-wrap items-center">
            <Dropdown
              labelName="demographic_handedness"
              labelPrompt="Handedness:"
              labelStyles="w-[9rem]"
              datalist={COMBO_ENUM_MAP.combo_demographic_handedness}
              defaultValue={subjectDemographicData.demographic_handedness}
              inputStyles="w-[18.5rem] text-clip overflow-hidden"
              onChange={changeHandler}
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
            <FormField
              inputType="text"
              labelName="subject_occupation"
              labelPrompt="Occupation"
              labelStyles={"w-[6rem]"}
              defaultValue={subjectDemographicData.subject_occupation}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
              inputStyles={"w-[8.5rem] mr-2.5"}
            />
            <Dropdown
              labelName="veteran"
              labelPrompt="Veteran: "
              labelStyles="w-[4rem]"
              datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
              defaultValue={subjectDemographicData.veteran}
              onChange={changeHandler}
              inputStyles={"w-[5.5rem]"}
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center">
            <Dropdown
              labelName="demographic_race"
              labelPrompt="Race"
              labelStyles="w-[9rem]"
              datalist={COMBO_ENUM_MAP.combo_demographic_race}
              defaultValue={subjectDemographicData.demographic_race}
              onChange={changeHandler}
              inputStyles="w-[18.5rem] text-clip overflow-hidden"
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center">
            <FormField
              inputType="text"
              labelName="demographic_race_additional"
              labelPrompt="Race (Other)"
              labelStyles={"w-[9rem]"}
              defaultValue={subjectDemographicData.demographic_race_additional}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center">
            <Dropdown
              labelName="hispanic"
              labelPrompt="Hispanic?"
              labelStyles="w-[9rem]"
              datalist={COMBO_ENUM_MAP.combo_yes_no_decline}
              defaultValue={subjectDemographicData.hispanic}
              onChange={changeHandler}
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center">
            <Dropdown
              labelName="demographic_country_origin"
              labelPrompt="If yes, origin:"
              labelStyles="w-[9rem]"
              datalist={COMBO_ENUM_MAP.combo_demographic_country_origin}
              defaultValue={subjectDemographicData.demographic_country_origin}
              onChange={changeHandler}
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center">
            <FormField
              inputType="number"
              labelName="education_level"
              labelPrompt="Education Level (year):"
              labelStyles={"w-[9rem]"}
              defaultValue={subjectDemographicData.education_level}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center text-sm">
            To Note For Education Level:<br />
            0-11 Less than HS, 12 HS or GED, 13-15 Some college, 16 Bachelor's degree, 18 Master's degree, 20 Doctorate
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center">
            <FormField
              inputType="text"
              labelName="education_comment"
              labelPrompt="Education comment:"
              labelStyles={"w-[9rem]"}
              defaultValue={subjectDemographicData.education_comment}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
            />
          </div>

          {/* VIP and Study Partner moved */}
          {/* <div className="mb-4 flex flex-row flex-wrap items-center">
            <Dropdown
              labelName="study_partner"
              labelPrompt="Study Partner?"
              labelStyles={"w-[10rem]"}
              datalist={Object.values(ENUM_YES_NO_SELECT)}
              defaultValue={subjectDemographicData.hispanic} // study partner? 
              onChange={changeHandler}
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center">
            <Dropdown
              labelName="vip_status"
              labelPrompt="VIP"
              labelStyles="w-[10rem]"
              datalist={Object.values(ENUM_YES_NO_SELECT)}
              onChange={changeHandler}
              inputStyles="w-12 text-clip overflow-hidden"
            />
          </div> */}
        </div>
      </div>

      <div className="flex space-x-5">
        <div className="w-1/2 pr-8">
          <div className="border p-2">
            <h2 className="font-bold text-lg mb-4">Language Information</h2>
            <div className="mb-2 flex flex-row items-center">
              <Dropdown
                labelName="demographic_language_1"
                labelPrompt="Language of Proficiency:"
                labelStyles="w-[7rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.demographic_language_1}
                inputStyles="justify-between"
                onChange={changeHandler}
              />
              &nbsp;&nbsp;
              <Dropdown
                labelName="demographic_language_1_degree"
                labelPrompt="Degree of Proficiency:"
                labelStyles="w-[7rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language_degree}
                defaultValue={subjectDemographicData.demographic_language_1_degree}
                inputStyles="justify-between"
                onChange={changeHandler}
              />
            </div>

            <div className="mb-2 flex flex-row items-center">
              <Dropdown
                labelName="demographic_language_2"
                labelPrompt="Other Language Known #2:"
                labelStyles="w-[7rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.demographic_language_2}
                inputStyles="justify-between"
                onChange={changeHandler}
              />
              &nbsp;&nbsp;
              <Dropdown
                labelName="demographic_language_2_degree"
                labelPrompt="Degree of Proficiency:"
                labelStyles="w-[7rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language_degree}
                defaultValue={subjectDemographicData.demographic_language_2_degree}
                inputStyles="justify-between"
                onChange={changeHandler}
              />
            </div>

            <div className="mb-2 flex flex-row items-center">
              <Dropdown
                labelName="demographic_language_3"
                labelPrompt="Other Language Known #3:"
                labelStyles="w-[7rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.demographic_language_3}
                inputStyles="justify-between"
                onChange={changeHandler}
              />
              &nbsp;&nbsp;
              <Dropdown
                labelName="demographic_language_3_degree"
                labelPrompt="Degree of Proficiency:"
                labelStyles="w-[7rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language_degree}
                defaultValue={subjectDemographicData.demographic_language_3_degree}
                inputStyles="justify-between"
                onChange={changeHandler}
              />
            </div>

            <div className="mb-2 flex flex-row items-center">
              <Dropdown
                labelName="demographic_language_testing"
                labelPrompt="Language of Testing:"
                labelStyles="w-[12rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.demographic_language_testing}
                inputStyles="w-[25rem]"
                onChange={changeHandler}
              />
            </div>

            <div className="mb-2 flex flex-row items-center">
              <Dropdown
                labelName="demographic_language_caregiver"
                labelPrompt="Language of Informant:"
                labelStyles="w-[12rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.demographic_language_caregiver}
                inputStyles="w-[25rem]"
                onChange={changeHandler}
              />
            </div>

            <div className="mb-2 flex flex-row items-center">
              <Dropdown
                labelName="subject_contact_type"
                labelPrompt="Language Info provided by:"
                labelStyles="w-[12rem]"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.subject_contact_type}
                inputStyles="w-[25rem]"
                onChange={changeHandler}
              />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}