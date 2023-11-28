import React from 'react';
import ReactTooltip from 'react-tooltip';

function GeneralDemographics() {
  return (
    <div className="w-1/3 p-4">
      <h2 className="font-bold text-sm mb-2">General Demographics</h2>

      <div className="mb-2 flex flex-row items-center justify-start">
        <label className="w-1/3 text-sm pr-2">DOB:</label>
        <div className="w-1/3">
          <input type="date" className="border rounded p-1 w-full text-sm" />
        </div>
      </div>

      <div className="mb-2 flex flex-row items-center justify-start">
        <label className="w-1/3 text-sm pr-2">Age:</label>
        <input type="number" className="border rounded p-1 w-2/5 text-sm" />
      </div>

      <div className="mb-2 flex flex-row items-center justify-start">
        <label className="w-1/5 text-sm pr-2">Gender:</label>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <select className="w-2/5 border rounded p-1 text-sm">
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
     


      <div className="mb-2 flex flex-row items-center justify-start">
        <label className="w-1/3 text-sm pr-2">Marital Status:</label>
        <select className="w-2/3 border rounded p-1 text-sm">
          <option value="">Select Marital Status</option>
          <option value="single">Single</option>
          <option value="married">Married</option>
          {/* Add other options if necessary */}
        </select>
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">Handedness:</label>
        <input type="text" className="border rounded p-1 w-2/3 text-sm" />
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">Occupation:</label>
        <input type="text" className="border rounded p-1 w-1/2 text-sm"  />
      </div>

      <div className="mb-2 flex flex-row items-center">
      <label className="w-1/4 text-sm pr-2">Veteran:</label>
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <select className="border rounded p-1 w-2/3 text-sm">
          <option value="">Select Veteran Status</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">Race:</label>
        <select className="w-2/3 border rounded p-1 text-sm">
          <option value="">Select Race</option>
          <option value="caucasian">Caucasian</option>
          <option value="african-american">African American</option>
          <option value="hispanic-latino">Hispanic or Latino</option>
          <option value="asian">Asian</option>
          <option value="native-american">Native American</option>
          <option value="middle-eastern">Middle Eastern</option>
          <option value="pacific-islander">Pacific Islander</option>
          {/* Add other race options if necessary */}
        </select>
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">Race (other):</label>
        <input type="text" className="border rounded p-1 w-2/3 text-sm" />
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">Hispanic?</label>
        <select className="w-2/3 border rounded p-1 text-sm">
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          {/* Add other options if necessary */}
        </select>
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">If yes, origin:</label>
        <input type="text" className="border rounded p-1 w-2/3 text-sm" />
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3  text-sm pr-2">Education Level (year):</label>
        <input type="number" className="border rounded p-1 w-2/3 text-sm" />
        
      </div>
      <div className="mb-2 flex flex-row items-center text-xs">
      To Note For Education Level:<br></br>
      0-11 Less than HS, 12 HS or GED, 13-15 Some college, 16 Bachelor's degree, 18 Master's degree, 20 Doctorate
          </div>
      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">Education comment:</label>
        <input type="text" className="border rounded p-1 w-2/3 text-sm" />
      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/3 text-sm pr-2">Study Partner:</label>
        <select className="w-2/3 border rounded p-1 text-sm">
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          {/* Add other options if necessary */}
        </select>
        

      </div>

      <div className="mb-2 flex flex-row items-center">
        <label className="w-1/6 text-sm pr-2">VIP:</label>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <select className="w-5/12 border rounded p-1 text-sm">
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          {/* Add other options if necessary */}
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