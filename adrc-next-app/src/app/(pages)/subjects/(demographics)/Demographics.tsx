"use client";
import React, { useEffect, useMemo } from "react";
import { COMBOS } from "@/app/constants";
import { ENDPOINTS } from "@/app/constants";
import Dropdown from "@/components/ui/dropdown";
import {
  DefaultSubjectDemographics,
  SubjectDemographicsData,
} from "@/lib/types";
import { useChangeHandler, useComboData } from "@/lib/hooks";
import { getDataByID } from "@/lib/functions";
import FormField from "@/components/ui/formfield";

export function Demographics({ subjectID }: { subjectID: number }) {
  const [subjectDemographicData, setSubjectDemData, changeHandler] =
    useChangeHandler<SubjectDemographicsData>(
      DefaultSubjectDemographics,
      ENDPOINTS.subject_demographic
    );

  useEffect(() => {
    (async () => {
      const subjectDem = await getDataByID(
        subjectID,
        ENDPOINTS.subject_demographic,
        DefaultSubjectDemographics
      );
      setSubjectDemData(subjectDem[0]);
    })();
  }, [setSubjectDemData, subjectID]);

  const comboTableNames = useMemo(
    () => [
      COMBOS.sex_at_birth,
      COMBOS.gender,
      COMBOS.marital,
      COMBOS.handedness,
      COMBOS.yes_no_unknown,
      COMBOS.race,
      COMBOS.yes_no_decline,
      COMBOS.country_origin,
      COMBOS.language,
      COMBOS.language_degree,
    ],
    []
  );
  const COMBO_ENUM_MAP = useComboData(comboTableNames);

  const age =
    new Date().getFullYear() -
    (subjectDemographicData.dob
      ? new Date(subjectDemographicData.dob).getFullYear()
      : new Date().getFullYear());

  return (
    <div className="my-5 lg:flex">
      <div className="lg:flex">
        <div
          id="General Demographics"
          className="bg-white p-4 flex-1 lg:w-1/2 rounded border border-black lg:mr-1"
        >
          <h2 className="font-bold text-lg mb-3">General Demographics</h2>
          <div className="mb-4 flex flex-row gap-5 flex-wrap">
            <FormField
              inputType="date"
              labelName="dob"
              labelPrompt="DOB"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="w-[8rem] text-sm border shadow-sm"
              defaultValue={subjectDemographicData.dob}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
              className="flex grid-flow-row"
            />
            <FormField
              inputType="text"
              labelName="age"
              labelPrompt="Age"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="text-sm border shadow-sm w-[3rem]"
              defaultValue={age}
              onChange={changeHandler}
              onBlur={changeHandler}
              className="flex grid-flow-row"
            />
            <Dropdown
              labelName="gender"
              labelPrompt="Gender"
              labelStyles="w-fit text-sm pr-3"
              datalist={COMBO_ENUM_MAP.combo_demographic_gender}
              defaultValue={subjectDemographicData.demographic_gender}
              onChange={changeHandler}
              inputStyles="w-24 text-clip overflow-hidden border shadow-sm text-sm"
              className="flex flex-1 grid-flow-row"
            />
          </div>

          <div className="mb-4 flex flex-row gap-5 flex-wrap">
            <Dropdown
              labelName="demographic_marital_status_combo"
              labelPrompt="Marital Status"
              labelStyles="w-fit text-sm pr-3"
              datalist={COMBO_ENUM_MAP.combo_demographic_marital_status}
              defaultValue={
                subjectDemographicData.demographic_marital_status_combo
              }
              onChange={changeHandler}
              inputStyles="w-[3rem] text-sm text-clip overflow-hidden border shadow-sm"
              className="flex flex-1 grid-flow-row"
            />
            <Dropdown
              labelName="demographic_handedness"
              labelPrompt="Handedness"
              labelStyles="w-fit text-sm pr-3"
              datalist={COMBO_ENUM_MAP.combo_demographic_handedness}
              defaultValue={subjectDemographicData.demographic_handedness}
              inputStyles="w-[3rem] text-sm text-clip overflow-hidden border shadow-sm"
              onChange={changeHandler}
              className="flex flex-1 grid-flow-row"
            />
          </div>

          <div className="mb-4 flex flex-row gap-5 flex-wrap">
            <FormField
              inputType="text"
              labelName="subject_occupation"
              labelPrompt="Occupation"
              labelStyles="w-fit text-sm pr-3"
              defaultValue={subjectDemographicData.subject_occupation}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
              inputStyles="w-[8.5rem] text-sm border shadow-sm"
              className="flex flex-1 grid-flow-row"
            />
            <Dropdown
              labelName="veteran"
              labelPrompt="Veteran"
              labelStyles="w-fit text-sm pr-3"
              datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
              defaultValue={subjectDemographicData.veteran}
              onChange={changeHandler}
              inputStyles="w-[5.5rem] text-sm border shadow-sm"
              className="flex flex-1 grid-flow-row"
            />
          </div>

          <div className="mb-4 flex flex-row gap-5 flex-wrap">
            <Dropdown
              labelName="demographic_race"
              labelPrompt="Race"
              labelStyles="w-fit text-sm pr-3"
              datalist={COMBO_ENUM_MAP.combo_demographic_race}
              defaultValue={subjectDemographicData.demographic_race}
              onChange={changeHandler}
              inputStyles="w-[9.5rem] text-sm text-clip overflow-hidden border shadow-sm"
              className="flex flex-1 grid-flow-row"
            />
            <FormField
              inputType="text"
              labelName="demographic_race_additional"
              labelPrompt="Race (Other)"
              labelStyles={"w-fit text-sm pr-3"}
              inputStyles="w-[9.5rem] text-sm border shadow-sm"
              defaultValue={subjectDemographicData.demographic_race_additional}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
              className="flex flex-1 grid-flow-row"
            />
            <Dropdown
              labelName="hispanic"
              labelPrompt="Hispanic?"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="text-sm border shadow-sm"
              datalist={COMBO_ENUM_MAP.combo_yes_no_decline}
              defaultValue={subjectDemographicData.hispanic}
              onChange={changeHandler}
              className="flex flex-1 grid-flow-row"
            />
            <Dropdown
              labelName="demographic_country_origin"
              labelPrompt="If yes, origin:"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="text-sm border shadow-sm"
              datalist={COMBO_ENUM_MAP.combo_demographic_country_origin}
              defaultValue={subjectDemographicData.demographic_country_origin}
              onChange={changeHandler}
              className="flex flex-1 grid-flow-row"
            />
          </div>

          <div className="mb-4 flex flex-row flex-wrap items-center">
            <div className="flex">
              <FormField
                inputType="number"
                labelName="education_level"
                labelPrompt="Education Level (year):"
                labelStyles="w-fit text-sm"
                inputStyles="w-[3rem] text-sm border shadow-sm"
                defaultValue={subjectDemographicData.education_level}
                onKeyDown={changeHandler}
                onBlur={changeHandler}
              />
            </div>
            <div className="text-xs pl-4 pt-1 w-fit flex-1">
              To Note For Education Level:
              <br />
              0-11 Less than HS, 12 HS or GED, 13-15 Some college, 16 Bachelor's
              degree, 18 Master's degree, 20 Doctorate
            </div>
          </div>

          <div className="mb-4 flex flex-row flex-wrap">
            <FormField
              inputType="text"
              labelName="education_comment"
              labelPrompt="Education comment:"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="text-sm border shadow-sm"
              defaultValue={subjectDemographicData.education_comment}
              onKeyDown={changeHandler}
              onBlur={changeHandler}
              className="flex flex-1 grid-flow-row"
            />
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="p-4 bg-white flex-1 rounded border border-black -lg:mt-2 lg:ml-1">
            <h2 className="font-bold text-lg mb-4">Language Information</h2>
            <div className="mb-4 flex flex-row gap-5 flex-wrap">
              <Dropdown
                labelName="demographic_language_1"
                labelPrompt="Language of Proficiency:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.demographic_language_1}
                inputStyles="text-sm border shadow-sm"
                onChange={changeHandler}
                className="flex flex-1 grid-flow-row"
              />

              <Dropdown
                labelName="demographic_language_1_degree"
                labelPrompt="Degree of Proficiency:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language_degree}
                defaultValue={
                  subjectDemographicData.demographic_language_1_degree
                }
                inputStyles="text-sm border shadow-sm"
                onChange={changeHandler}
                className="flex flex-1 grid-flow-row"
              />
            </div>

            <div className="mb-4 flex flex-row gap-5 flex-wrap">
              <Dropdown
                labelName="demographic_language_2"
                labelPrompt="Other Language Known #2:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.demographic_language_2}
                inputStyles="text-sm border shadow-sm"
                onChange={changeHandler}
                className="flex flex-1 grid-flow-row"
              />
              <Dropdown
                labelName="demographic_language_2_degree"
                labelPrompt="Degree of Proficiency:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language_degree}
                defaultValue={
                  subjectDemographicData.demographic_language_2_degree
                }
                inputStyles="text-sm border shadow-sm"
                onChange={changeHandler}
                className="flex flex-1 grid-flow-row"
              />
            </div>

            <div className="mb-8 flex flex-row gap-5 flex-wrap">
              <Dropdown
                labelName="demographic_language_3"
                labelPrompt="Other Language Known #3:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.demographic_language_3}
                inputStyles="text-sm border shadow-sm"
                onChange={changeHandler}
                className="flex flex-1 grid-flow-row"
              />
              <Dropdown
                labelName="demographic_language_3_degree"
                labelPrompt="Degree of Proficiency:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language_degree}
                defaultValue={
                  subjectDemographicData.demographic_language_3_degree
                }
                inputStyles="text-sm border shadow-sm"
                onChange={changeHandler}
                className="flex flex-1 grid-flow-row"
              />
            </div>

            <div className="mb-4 flex flex-1 flex-col gap-5 flex-wrap">
              <Dropdown
                labelName="demographic_language_testing"
                labelPrompt="Language of Testing:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={
                  subjectDemographicData.demographic_language_testing
                }
                inputStyles="text-sm border shadow-sm"
                onChange={changeHandler}
                className="flex "
              />
              <Dropdown
                labelName="demographic_language_caregiver"
                labelPrompt="Language of Informant:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={
                  subjectDemographicData.demographic_language_caregiver
                }
                inputStyles="w-[25rem] text-sm border shadow-sm"
                onChange={changeHandler}
                // className="flex flex-1 grid-flow-row"
              />
              <Dropdown
                labelName="subject_contact_type"
                labelPrompt="Language Info provided by:"
                labelStyles="w-fit text-sm pr-3"
                datalist={COMBO_ENUM_MAP.combo_demographic_language}
                defaultValue={subjectDemographicData.subject_contact_type}
                inputStyles="w-[25rem] text-sm border shadow-sm"
                onChange={changeHandler}
                // className="flex flex-1 grid-flow-row"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
