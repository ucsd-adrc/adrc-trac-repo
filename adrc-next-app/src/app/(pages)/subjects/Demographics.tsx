import { InformationCircleIcon } from '@heroicons/react/24/solid';
import React from 'react';
import { Tooltip } from 'react-tooltip'

function GeneralDemographics() {
  return (
    <div className="p-4 w-2/3">
      <h2 className="font-bold text-lg mb-4">General Demographics</h2>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">DOB:</label>
        <div className="w-full md:w-2/3 lg:w-1/4">
          <input type="date" className="border rounded w-full md:w-2/3 lg:w-3/4 border rounded p-1" />
        </div>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Age:</label>
        <input type="number" className="border rounded w-full md:w-2/3 lg:w-3/4 border rounded p-1" />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Gender:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1">          
        <option value="">Select Gender</option>
          <option value="man">Man</option>
          <option value="woman">Woman</option>
          <option value="transgender_man">Transgender Man</option>
          <option value="transgender_woman">Transgender Woman</option>
          <option value="non_binary_genderqueer">Non-binary/genderqueer</option>
          <option value="two_spirit">Two-Spirit (If you are AIAN)</option>
          <option value="other">I use a different term</option>
          <option value="dont_know">Don&apos;t Know</option>
          <option value="prefer_not_to_answer">Prefer not to answer</option>
        </select>
      </div>
     


      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Marital Status:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          <option value="">Select Marital Status</option>
          <option value="single">Single</option>
          <option value="married">Married</option>
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Handedness:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Occupation:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" />
      </div>

        <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Veteran:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          <option value="">Select Veteran Status</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

        <div className="mb-4 flex flex-row flex-wrap items-center">
          <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Race:</label>
          <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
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
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
          <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Hispanic?</label>
          <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">If yes, origin:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" />
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Education Level <br />(year):<InformationCircleIcon className="my-anchor-element h-5"/></label>
        <input type="number" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" />
        
        <Tooltip anchorSelect=".my-anchor-element" className="grid grid-cols-[auto-fill,minmax(0,1fr)] ">
        <div className="col-span-2 justify-self-center">To Note For Education Level:</div>
        <div className="justify-self-center">0-11</div> <div>Less than HS</div> 
        <div className="justify-self-center">12</div> <div>HS or GED</div>
        <div className="justify-self-center">13-15</div> <div>Some college</div> 
        <div className="justify-self-center">16</div> <div>Bachelor&apos;s degree</div> 
        <div className="justify-self-center">18</div> <div>Master&apos;s degree</div> 
        <div className="justify-self-center">20</div> <div>Doctorate</div>
        </Tooltip>
      </div>
      

      {/*<div className="mb-4 flex flex-row flex-wrap items-center text-sm">
        To Note For Education Level:<br />
        0-11 Less than HS <br />
        12 HS or GED <br />
        13-15 Some college <br />
        16 Bachelor&apos;s degree <br />
        18 Master&apos;s degree <br />
        20 Doctorate
      </div>*/}

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Education comment:</label>
        <input type="text" className="border rounded p-1 w-full md:w-2/3 lg:w-3/4 text-base" />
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


function LanguageInformation() {
  return (
    <div className="w-1/2 pr-8">
      <div className="border p-2">
        <h2 className="font-bold text-sm mb-2">Language Information</h2>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Language of Proficiency:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
          &nbsp;&nbsp; 
          <label className="w-1/3 text-sm pr-2">Degree of Proficiency:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Other Language Known #2:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
          &nbsp;&nbsp; 
          <label className="w-1/3 text-sm pr-2">Degree of Proficiency:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Other Language Known #3:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
          &nbsp;&nbsp; 
          <label className="w-1/3 text-sm pr-2">Degree of Proficiency:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Language of Testing:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
        </div>

        <div className="mb-2 flex flex-row items-center">
          <label className="w-1/3 text-sm pr-2">Language of Informant:</label>
          <select className="w-2/3 border rounded p-1 text-sm">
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


export function Demographics() {
    return (
      <div className="p-20 space-y-5">

        <div className="flex space-x-5">
          <GeneralDemographics />
          
        </div>
        <div className="flex space-x-5">
          <LanguageInformation />
        </div>

      </div>


    
  
    );
  }
