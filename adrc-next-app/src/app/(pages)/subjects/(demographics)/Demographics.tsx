'use client'
import React, { useState, useEffect } from 'react';
import { ENUM_GENDER_OPTIONS, ENUM_YES_NO_SELECT, ENUM_MARITAL_STATUS, ENUM_RACE, ENUM_VETERAN_STATUS, SubjectDemographics, ENUM_LANGUAGE, ENUM_PROFICIENCY_OF_LANGUAGE } from '@/app/constants';
import { ENDPOINTS } from '@/app/constants';
import Dropdown from '@/components/ui/dropdown';
import { useChangeHandler } from "@/lib/functions"
import { DefaultSubjectDemographicData } from '@/lib/types';

function GeneralDemographics({subjectDem}: {subjectDem: SubjectDemographics}
){
  const [subjectDemographicData, setSubjectDemData, changeHandler] = useChangeHandler<SubjectDemographics>(
    DefaultSubjectDemographicData,
    ENDPOINTS.subject_demographic,
    () => {}
  )

  return (
    <div className="p-4 w-2/3">
      <h2 className="font-bold text-lg mb-4">General Demographics</h2>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">DOB:</label>
        <div className="w-full md:w-2/3 lg:w-1/4">
          <input type="date" className="border rounded w-full md:w-2/3 lg:w-3/4 border rounded p-1" defaultValue={subjectDem.dob}/>
        </div>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Age:</label>
        <input type="number" className="border rounded w-full md:w-2/3 lg:w-3/4 border rounded p-1" defaultValue={subjectDem.age}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <Dropdown 
          labelName="gender"
          labelPrompt="Gender"
          labelStyles="w-[12rem]"
          datalist={Object.values(ENUM_GENDER_OPTIONS)}
          defaultValue={subjectDem.demographic_gender}
          onChange={changeHandler}
          inputStyles="w-12 text-clip overflow-hidden"
        />
      </div>
     
      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <Dropdown 
          labelName="marital_status"
          labelPrompt="Marital Status"
          labelStyles="w-[12rem]"
          datalist={Object.values(ENUM_MARITAL_STATUS)}
          defaultValue={subjectDem.demographic_marital_status}
          onChange={changeHandler}
          inputStyles="w-12 text-clip overflow-hidden"
        />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Handedness:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={subjectDem.demographic_handedness}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Occupation:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={subjectDem.subject_occupation}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <Dropdown 
          labelName="veteran_status"
          labelPrompt="Veteran Status"
          labelStyles="w-[12rem]"
          datalist={Object.values(ENUM_VETERAN_STATUS)}
          defaultValue={subjectDem.veteran}
          onChange={changeHandler}
          inputStyles="w-12 text-clip overflow-hidden"
        />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <Dropdown 
          labelName="race"
          labelPrompt="Race"
          labelStyles="w-[12rem]"
          datalist={Object.values(ENUM_RACE)}
          defaultValue={subjectDem.demographic_race}
          onChange={changeHandler}
          inputStyles="w-12 text-clip overflow-hidden"
        />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Race (other):</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={subjectDem.demographic_race_additional}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <Dropdown 
          labelName="hispanic_status"
          labelPrompt="Hispanic?"
          labelStyles="w-[12rem]"
          datalist={Object.values(ENUM_YES_NO_SELECT)}
          defaultValue={subjectDem.hispanic}
          onChange={changeHandler}
          inputStyles="w-12 text-clip overflow-hidden"
        />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">If yes, origin:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={subjectDem.demographic_country_origin}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Education Level (year):</label>
        <input type="number" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={subjectDem.education_level}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center text-sm">
        To Note For Education Level:<br />
        0-11 Less than HS, 12 HS or GED, 13-15 Some college, 16 Bachelor's degree, 18 Master's degree, 20 Doctorate
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Education comment:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={subjectDem.education_comment}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Study Partner:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <Dropdown 
          labelName="study_partner"
          labelPrompt="Study Partner?"
          labelStyles="w-[12rem]"
          datalist={Object.values(ENUM_YES_NO_SELECT)}
          defaultValue={subjectDem.hispanic} // study partner? 
          onChange={changeHandler}
          inputStyles="w-12 text-clip overflow-hidden"
        />
        </select>
        

      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <Dropdown 
          labelName="vip_status"
          labelPrompt="VIP"
          labelStyles="w-[12rem]"
          datalist={Object.values(ENUM_YES_NO_SELECT)}
          defaultValue={subjectDem.hispanic} //vip? 
          onChange={changeHandler}
          inputStyles="w-12 text-clip overflow-hidden"
        />
      </div>
     
    </div>
  );
}

function LanguageInformation({subjectDem}: {subjectDem: SubjectDemographics}) {
  return (
    <div className="w-1/2 pr-8">
      <div className="border p-2">
        <h2 className="font-bold text-sm mb-2">Language Information</h2>

        <div className="mb-2 flex flex-row items-center">
          <Dropdown 
            labelName="language_1"
            labelPrompt="Language of Proficiency:"
            labelStyles="w-[12rem]"
            datalist={Object.values(ENUM_LANGUAGE)}
            defaultValue={subjectDem.demographic_language_1} 
            inputStyles="w-12 text-clip overflow-hidden"
          />
          &nbsp;&nbsp; 
          <Dropdown 
            labelName="language_proficiency_1"
            labelPrompt="Degree of Proficiency:"
            labelStyles="w-[12rem]"
            datalist={Object.values(ENUM_PROFICIENCY_OF_LANGUAGE)}
            defaultValue={subjectDem.demographic_language_1_degree}
            inputStyles="w-12 text-clip overflow-hidden"
          />
        </div>

        <div className="mb-2 flex flex-row items-center">
          <Dropdown 
            labelName="language_2"
            labelPrompt="Other Language Known #2:"
            labelStyles="w-[12rem]"
            datalist={Object.values(ENUM_LANGUAGE)}
            defaultValue={subjectDem.demographic_language_2}
            inputStyles="w-12 text-clip overflow-hidden"
          />
          &nbsp;&nbsp;
          <Dropdown 
            labelName="language_proficiency_2"
            labelPrompt="Degree of Proficiency:"
            labelStyles="w-[12rem]"
            datalist={Object.values(ENUM_PROFICIENCY_OF_LANGUAGE)}
            defaultValue={subjectDem.demographic_language_2_degree}
            inputStyles="w-12 text-clip overflow-hidden"
          />
        </div>

        <div className="mb-2 flex flex-row items-center">
          <Dropdown 
            labelName="language_2"
            labelPrompt="Other Language Known #2:"
            labelStyles="w-[12rem]"
            datalist={Object.values(ENUM_LANGUAGE)}
            defaultValue={subjectDem.demographic_language_3}
            inputStyles="w-12 text-clip overflow-hidden"
          />
          &nbsp;&nbsp;
          <Dropdown 
            labelName="language_proficiency_2"
            labelPrompt="Degree of Proficiency:"
            labelStyles="w-[12rem]"
            datalist={Object.values(ENUM_PROFICIENCY_OF_LANGUAGE)}
            defaultValue={subjectDem.demographic_language_3_degree}
            inputStyles="w-12 text-clip overflow-hidden"
          />
        </div>

        <div className="mb-2 flex flex-row items-center">
          <Dropdown 
            labelName="language_testing"
            labelPrompt="Language of Testing:"
            labelStyles="w-[12rem]"
            datalist={Object.values(ENUM_LANGUAGE)}
            defaultValue={subjectDem.demographic_language_testing}
            inputStyles="w-12 text-clip overflow-hidden"
          />
        </div>

        <div className="mb-2 flex flex-row items-center">
          <Dropdown 
            labelName="language_informant"
            labelPrompt="Language of Informant:"
            labelStyles="w-[12rem]"
            datalist={Object.values(ENUM_LANGUAGE)}
            defaultValue={subjectDem.demographic_language_caregiver}
            inputStyles="w-12 text-clip overflow-hidden"
          />
        </div>
  
        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Language Info provided by:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
            <option value="">Select Provider</option>
            <option value="provider1">Provider 1</option>
            <option value="provider2">Provider 2</option>
            <option value="provider3">Provider 3</option>
          </select>
        </div>
      </div>
    </div>
  );
}


function UCSDInfo() {
  return (
    <div className="w-1/4 p-4">
      <h2 className="font-bold text-sm mb-2">Pertinent to UCSD</h2>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">UCSD Medical Record Number:</label>
        <input type="text" className="border rounded p-1 w-2/3 text-sm" />
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">UCSD Billing Pt. Number:</label>
        <input type="text" className="border rounded p-1 w-2/3 text-sm" />
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">UCSD Billing Expiration Date:</label>
        <input type="date" className="border rounded p-1 w-2/3 text-sm" />
      </div>
    </div>
  );
}

async function getDataByID(
  subjectID: number, 
  endpoint: string, 
  defaultData: SubjectDemographics
  ) {
  const url = `${endpoint}/${subjectID}`

  const response = await fetch(
    url,
    { cache: "no-cache"}
  ).catch(err => console.log(err))

  // log unsuccessful requests
  // return defaultData on failure
  if (!response?.ok) {
    console.log(`Failed to fetch ${url}: ${response?.status}`)
    return [defaultData]
  }

  console.log(response)
  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const json: Promise<{ data: SubjectDemographics[] }> = await response?.json()

  // retrieve data from response
  const data = (await json)?.data

  // check for empty list (return default otherwise)
  if (!data.length) {
    return [defaultData]
  }

  // return serversideprop (data)
  return data
}

export function Demographics({subjectID}: {
  subjectID: number
}
) {
  const defaultData: SubjectDemographics = {
    id: 0,
    age: 0,
    create_by: "",
    demographic_sex_at_birth: "",
    demographic_gender: "",
    demographic_marital_status: "",
    demographic_handedness: "",
    subject_occupation: "",
    veteran: "",
    demographic_race: "",
    demographic_race_additional: "",
    hispanic: "",
    demographic_country_origin: "",
    education_level: 0,
    education_comment: "",
    education_potential: "",
    demographic_language_1: "",
    demographic_language_2: "",
    demographic_language_3: "",
    demographic_language_testing: "",
    demographic_language_caregiver: "",
    subject_contact_type: "",
    demographic_language_1_degree: "",
    demographic_language_2_degree: "",
    demographic_language_3_degree: "",
  };

  const [subjectDemList, setDemographicList] = useState<SubjectDemographics[]>([]);
  const [subjectDemData, setDemographicData] = useState<SubjectDemographics>(defaultData)

  // Functions.ts and types.ts not defined yet 
  // const changeHandler = generateChangeHandler<SubjectDemographics>(
  //   subjectDemData,
  //   subjectDemList,
  //   0,
  //   ENDPOINTS.subject_recruitment,
  //   () => {},
  //   setRecruitmentList
  // )

  // temp default Data 
  

  useEffect(() => {
    (async () => {
      const subjectDem = await getDataByID(
        subjectID, 
        ENDPOINTS.subject_demographic, 
        defaultData
      )
      
      console.log(subjectDem)
      setDemographicList(subjectDem);
      setDemographicData(subjectDem[0])
    })();
  }, [subjectID]);

  console.log(subjectDemData)
    return (
      <div className="p-20 space-y-5">

        <div className="flex space-x-5">
          <GeneralDemographics subjectDem={subjectDemData}/>
          
        </div>
        <div className="flex space-x-5">
          <LanguageInformation subjectDem={subjectDemData}/>
        </div>

      </div>
    );
  }