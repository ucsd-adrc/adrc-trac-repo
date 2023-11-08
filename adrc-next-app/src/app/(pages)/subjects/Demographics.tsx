import React from 'react';

function GeneralDemographics() {
  return (
    <div className="flex space-x-5">
      <div className="border p-4">
        <h2 className="font-bold text-xl mb-4">General Demographics</h2>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">DOB:</label>
          <div className="col-span-2">
            <input type="date" className="border rounded p-2 w-full" />
          </div>
          <label className="w-1/3 text-left pr-4">Age:</label>
          <input type="number" className="border rounded p-2 text-sm" />
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Gender:</label>
          <select className="col-span-2">
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="No Answer">Decline to Answer</option>
          </select>
        </div>
        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Marital Status:</label>
          <select className="col-span-2">
            <option value="">Select Marital Status</option>
            <option value="single">Single</option>
            <option value="married">Married</option>
          </select>
        </div>
        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Handedness:</label>
          <input type="text" className="border rounded p-2 text-sm" />
        </div>
        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Occupation:</label>
          <input type="text" className="border rounded p-2 text-sm"  />
          <label className="w-1/3 text-left pr-4">Veteran:</label>
          <select className="col-span-2">
            <option value="">Select Veteran Status</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Race:</label>
          <select className="col-span-2">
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

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Race (other):</label>
          <input type="text" className="border rounded p-2 text-sm" />
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Hispanic?</label>
          <select className="col-span-2">
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            
          </select>
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">If yes, origin:</label>
          <input type="text" className= "border rounded p-2 text-sm" />
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Education Level (year):</label>
          <input type="text" className="border rounded p-2 text-sm" />
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Education comment:</label>
          <input type="text" className="border rounded p-2 text-sm" />
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Literate:</label>
          <select className="col-span-2">
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Woodcock-Munoz reading Test Education Equivalent:</label>
          <input type="text" className="border rounded p-2 text-sm" />
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Study Partner:</label>
          <select className="col-span-2">
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
          <label className="w-1/6 text-left pr-4">VIP:</label>
          <select className="col-span-2">
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Study Partner Registry ID:</label>
          <input type="text" className="border rounded p-2 text-sm" />
        </div>
      </div>
    </div>
  );
}


function LanguageInformation() {
  return (
    <div className="w-3/8 pr-8">
      <div className="border p-4">
        <h2 className="font-bold text-xl mb-4">Language Information</h2>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Language of Proficiency:</label>
          <select className="col-span-2 border rounded p-2">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
            
          </select>
          <label className="w-1/3 text-left pr-4">Degree of Proficiency:</label>
          <select className="col-span-2 border rounded p-2">
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            
          </select>
        </div>

        
        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Other Language Known #2:</label>
          <select className="col-span-2 border rounded p-2">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
           
          </select>
          <label className="w-1/3 text-left pr-4">Degree of Proficiency:</label>
          <select className="col-span-2 border rounded p-2">
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

       
        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Other Language Known #3:</label>
          <select className="col-span-2 border rounded p-2">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
            
          </select>
          <label className="w-1/3 text-left pr-4">Degree of Proficiency:</label>
          <select className="col-span-2 border rounded p-2">
            <option value="">Select Proficiency</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Language of Testing:</label>
          <select className="col-span-2 border rounded p-2">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Language of Informant:</label>
          <select className="col-span-2 border rounded p-2">
            <option value="">Select Language</option>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
        </div>

        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">Language Info provided by:</label>
          <select className="col-span-2 border rounded p-2">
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
    <div className="w-5/8">
      <div className="border p-4">
        <h2 className="font-bold text-xl mb-4">Pertinent to UCSD</h2>
        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">UCSD Medical Record Number:</label>
          <input type="text" className="border rounded p-2 text-sm" />
        </div>
        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">UCSD Billing Pt. Number:</label>
          <input type="text" className="border rounded p-2 text-sm" />
        </div>
        <div className="mb-4 flex flex-row items-center">
          <label className="w-1/3 text-left pr-4">UCSD Billing Expiration Date:</label>
          <input type="date" className="col-span-2" />
        </div>
      </div>
    </div>
  );
}


export function Demographics() {
    return (
      <div className="p-20 space-y-5">
        <div className="flex space-x-5">
          <button type="button" title="addendum" className="btn btn-padding">
            Print A1 Addendum
          </button>
          <button type="button" title="autopsy" className="btn btn-padding">
            Print Autopsy Report
          </button>
          <button type="button" title="DWS" className="btn btn-padding">
            Print DWS Report
          </button>
        </div>
        <div className="flex space-x-5">
          <GeneralDemographics />
          <UCSDInfo />
          
        </div>
        <div className="flex space-x-5">
          <LanguageInformation />
        </div>
        
        <div className="border p-4">
          <h2 className="font-bold text-xl mb-4">Comments</h2>
          <div className="mb-4">
            <textarea className="border rounded p-2 w-1/2" rows={4}></textarea>
        </div>
        </div>
      </div>


    
  
    );
  }