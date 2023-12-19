import React, { useState, useEffect } from 'react';
import { SubjectDemographics } from '@/app/constants';
import { ENDPOINTS } from '@/app/constants';
// import { generateChangeHandler } from "@/lib/functions"
// import { DefaultMedRecordData } from "@/lib/types"

function GeneralDemographics(subjectDem: {
  subjectDem: SubjectDemographics[]
}) {
  const data = subjectDem.subjectDem[0]
  const dob = data.dob
  const gender = data.demographic_gender
  const marStatus = data.demographic_marital_status
  const handedness = data.demographic_handedness
  const occupation = data.subject_occupation
  const veteran = data.veteran
  const race = data.demographic_race
  const raceOther = data.demographic_race_additional
  const hispanic = data.hispanic
  const origin = data.demographic_country_origin
  const education = data.education_level
  const educationComment = data.education_comment
  // const studyPartner??
  
  
  console.log(data)
  return (
    <div className="p-4 w-2/3">
      <h2 className="font-bold text-lg mb-4">General Demographics</h2>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">DOB:</label>
        <div className="w-full md:w-2/3 lg:w-1/4">
          <input type="date" className="border rounded w-full md:w-2/3 lg:w-3/4 border rounded p-1" defaultValue={dob}/>
        </div>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Age:</label>
        <input type="number" className="border rounded w-full md:w-2/3 lg:w-3/4 border rounded p-1" />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Gender:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1" defaultValue={gender}>          
        <option value="">Select Gender</option>
          <option value="man">Man</option>
          <option value="woman">Woman</option>
          <option value="transgender_man">Transgender Man</option>
          <option value="transgender_woman">Transgender Woman</option>
          <option value="non_binary_genderqueer">Non-binary/genderqueer</option>
          <option value="two_spirit">Two-Spirit (If you are AIAN)</option>
          <option value="other">I use a different term</option>
          <option value="dont_know">Don't Know</option>
          <option value="prefer_not_to_answer">Prefer not to answer</option>
        </select>
      </div>
     


      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Marital Status:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base" defaultValue={marStatus}>
          <option value="">Select Marital Status</option>
          <option value="single">Single</option>
          <option value="married">Married</option>
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Handedness:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={handedness}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Occupation:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={occupation}/>
      </div>

        <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Veteran:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base" defaultValue={veteran}>
          <option value="">Select Veteran Status</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

        <div className="mb-4 flex flex-row flex-wrap items-center">
          <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Race:</label>
          <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base" defaultValue={race}>
          <option value="">Select Race</option>
          <option value="caucasian">Caucasian</option>
          <option value="african-american">African American</option>
          <option value="hispanic-latino">Hispanic or Latino</option>
          <option value="asian">Asian</option>
          <option value="native-american">Native American</option>
          <option value="middle-eastern">Middle Eastern</option>
          <option value="pacific-islander">Pacific Islander</option>
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Race (other):</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={raceOther}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
          <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Hispanic?</label>
          <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base" defaultValue={hispanic}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">If yes, origin:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={origin}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Education Level (year):</label>
        <input type="number" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={education}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center text-sm">
        To Note For Education Level:<br />
        0-11 Less than HS, 12 HS or GED, 13-15 Some college, 16 Bachelor's degree, 18 Master's degree, 20 Doctorate
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Education comment:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" defaultValue={educationComment}/>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Study Partner:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
        

      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">VIP:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
     
    </div>
  );
}


function LanguageInformation(subjectDem: {
  subjectDem: SubjectDemographics[]
}) {
  const data = subjectDem.subjectDem[0]
  const langProficiency = data.demographic_language_1
  const degreeOfLang1 = data.demographic_language_1_degree
  const lang2 = data.demographic_language_2
  const degreeOfLang2 = data.demographic_language_2_degree
  const lang3 = data.demographic_language_3
  const degreeOfLang3 = data.demographic_language_3_degree
  const langOfTesting = data.demographic_language_testing
  const langOfInformant = data.demographic_language_caregiver
  console.log(langOfTesting)
  return (
    <div className="w-1/2 pr-8">
      <div className="border p-2">
        <h2 className="font-bold text-sm mb-2">Language Information</h2>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Language of Proficiency:</label>
          <select className="w-2/3 border rounded p-1 text-sm" defaultValue={langProficiency}>
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
          &nbsp;&nbsp; 
          <label className="w-1/3 text-sm pr-2">Degree of Proficiency:</label>
          <select className="w-2/3 border rounded p-1 text-sm" defaultValue={degreeOfLang1}>
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Other Language Known #2:</label>
          <select className="w-2/3 border rounded p-1 text-sm" defaultValue={lang2}>
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
          &nbsp;&nbsp; 
          <label className="w-1/3 text-sm pr-2">Degree of Proficiency:</label>
          <select className="w-2/3 border rounded p-1 text-sm"  defaultValue={degreeOfLang2}>
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Other Language Known #3:</label>
          <select className="w-2/3 border rounded p-1 text-sm" defaultValue={lang3}>
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
          &nbsp;&nbsp; 
          <label className="w-1/3 text-sm pr-2">Degree of Proficiency:</label>
          <select className="w-2/3 border rounded p-1 text-sm" defaultValue={degreeOfLang3}>
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Language of Testing:</label>
          <select className="w-2/3 border rounded p-1 text-sm" defaultValue={"english"}>
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
            <option value="ENGLISH">ENGLISH</option>
          </select>
        </div>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Language of Informant:</label>
          <select className="w-2/3 border rounded p-1 text-sm" defaultValue={langOfInformant}>
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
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


export function Demographics({subjectID}: {
  subjectID: number
}
) {
  const [subjectDemList, setDemographictList] = useState<SubjectDemographics[]>([]);
  const [subjectDemData, setDemographicData] = useState<SubjectDemographics>(subjectDemList[0])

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
  const defaultData: SubjectDemographics = {
    id: 0,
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

  useEffect(() => {
    (async () => {
      const subjectDem = await getDataByID(
        subjectID, 
        ENDPOINTS.subject_demographic, 
        defaultData
      )

        setDemographictList(subjectDem);
        setDemographictList(subjectDem[0])
    })();
  }, [subjectID]);

    return (
      <div className="p-20 space-y-5">

        <div className="flex space-x-5">
          <GeneralDemographics subjectDem={subjectDemList}/>
          
        </div>
        <div className="flex space-x-5">
          <LanguageInformation subjectDem={subjectDemList}/>
        </div>

      </div>


    
  
    );
  }