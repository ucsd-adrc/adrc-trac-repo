const fs = require('fs').promises;
const path = require('path');
const puppeteer = require("puppeteer");

// Check if an entry is equal to a true value and prints to console the category
async function checkEqual(currEntry, truVal, category){
    const currVal = await currEntry.getProperty("value");
    const currText = await currVal.jsonValue();
    if(currText == truVal){
        console.log("Passed - " + category);
    }else{
        console.log("Failed - " + category);
    }
}
async function checkEqualMultVals(currEntries, truVals, categories){
    const length = currEntries.length;
    for(let i = 0; i < length; i++){
        await checkEqual(currEntries[i], truVals[i], categories[i]);
    }
}
async function main() {
    // Go to website on dev server
    const browser = await puppeteer.launch({headless: false, defaultViewport: { width: 1280, height: 800 }});
    const page = await browser.newPage();
   
    await page.goto('http://localhost:3000/', {waitUntil: 'networkidle2', timeout:5000});
   
    // Navigate to the participants page and click on the search dropdown. Check that there are at least 10 options
    // DELETE LATER
    function delay(time) {
        return new Promise(function(resolve) { 
            setTimeout(resolve, time)
        });
     }
    await page.waitForSelector('nav');
    const links = await page.$$('a');
   
    await links[2].click();  // link[2] refers to the link for participants in the navbar
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItems = await page.$$eval('#subjectSearchList > option', element => element.length);
    if(numItems >= 10){
        console.log("Passed Test 1");
    }else{
        console.log("Failed Test 1");
    }
    
    // Navigate to the protocol page and professional contacts page as well and check dropdown for options
    const linksForProtocol = await page.$$('a');
    await linksForProtocol[1].click();
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItemsProtocol = await page.$$eval('#protocolSearchList > option', element => element.length);
    if(numItemsProtocol >= 10){
        console.log("Passed Test 2");
    }else{
        console.log("Failed Test 2");
    }
    const linksForProfContacts = await page.$$('a');
    await linksForProfContacts[3].click();
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItemsProfContacts = await page.$$eval('#subjectSearchList > option', element => element.length);
    if(numItemsProfContacts >= 10){
        console.log("Passed Test 3");
    }else{
        console.log("Failed Test 3");
    }

    // Navigate to a specific subject within the participants page, wait until the "/subject" API call has returned, then check that the values for fields match against the expected (e.g. first name matches "1" last name matches "Blank")

    console.log("Checking if values for fields match against expected \"/subject\" API call values");
    const linksFor4 = await page.$$('a');
    await linksFor4[2].click();
    
    await page.waitForNavigation({ waitUntil: 'load' });

    //get "/subject" API call return
    await page.reload();
    const subjectAPI = await page.waitForResponse(resp => resp.url().includes('/api/subject') && resp.status() === 200); 
    const responseJSON = await subjectAPI.json();
    //console.log(responseJSON.data[0]);
    const subjectData = responseJSON.data[0];

    const searchBar = await page.$("input");
    await searchBar.type("1) 1 BLANK");
    
    await page.waitForNavigation({ waitUntil: 'load' });
    
    const inputList = await page.$$('input');
    
    //First Name Value
    const firstNameVal = await inputList[0].getProperty("value");
    const firstNameText = await firstNameVal.jsonValue();
    if(firstNameText == subjectData['first_name']){
        console.log("Passed - First Name");
    }else{
        console.log("Failed - First Name");
    }
    //describe("Checking if field values match \"subject\" API call values", ()=>{
    //     test("First Name Value", ()=>{
    //         expect(firstNameText.toBe(subjectData['first_name']));
    //      });
    // });

    //Middle Name Value
    const middleNameVal = await inputList[1].getProperty("value");
    const middleNameText = await middleNameVal.jsonValue();
    if(middleNameText == subjectData['middle_name']){
        console.log("Passed - Middle Name");
    }else{
        console.log("Failed - Middle Name");
    }

    //Last Name Value
    const lastNameVal = await inputList[2].getProperty("value");
    const lastNameText = await lastNameVal.jsonValue();
    if(lastNameText == subjectData["last_name"]){
        console.log("Passed - Last Name");
    }else{
        console.log("Failed - Last Name");
    }

    //Registry Protocol ID
    const regIDVal = await inputList[3].getProperty("value");
    const regIDText = await regIDVal.jsonValue();
    if(regIDText == subjectData["registry_id"]){
        console.log("Passed - Registry Protocol ID");
    }else{
        console.log("Failed - Registry Protocol ID");
    }

    //Registry Protocol Status
    const regStatusVal = await inputList[4].getProperty("value");
    const regStatusText = await regStatusVal.jsonValue();
    if(regStatusText == subjectData["registry_status"]){
        console.log("Passed - Registry Protocol Status");
    }else{
        console.log("Failed - Registry Protocol Status");
    }

    //RP Status Change Date
    const RPDateVal = await inputList[5].getProperty("value");
    const RPDateText = await RPDateVal.jsonValue();
    if(RPDateText == subjectData["registry_date"].substring(0, 10)){
        console.log("Passed - RP Status Change Date");
    }else{
        console.log("Failed - RP Status Change Date");
    }

    //ADRC Long ID
    const adrcLongIDVal = await inputList[6].getProperty("value");
    const adrcLongIDText = await adrcLongIDVal.jsonValue();
    if(adrcLongIDText == subjectData["long_id"]){
        console.log("Passed - ADRC Long ID");
    }else{
        console.log("Failed - ADRC Long ID");
    }

    //ADRC Long Status
    const adrcLongStatusVal = await inputList[7].getProperty("value");
    const adrcLongStatusText = await adrcLongStatusVal.jsonValue();
    if(adrcLongStatusText == subjectData["long_status"]){
        console.log("Passed - ADRC Long Status");
    }else{
        console.log("Failed - ADRC Long Status");
    }

    //ADRC Status Change Date
    const ADRCDateVal = await inputList[8].getProperty("value");
    const ADRCDateText = await ADRCDateVal.jsonValue();
    if(ADRCDateText == subjectData["long_date"].substring(0, 10)){
        console.log("Passed - ADRC Status Change Date");
    }else{
        console.log("Failed - ADRC Status Change Date");
    }

    // Navigate to each tab under the participants page and check that the values match against expected values after API call returns

    // Contacts - None
    // Demographics 
    // Go to Demographics Tab
    const DemographicsTab = await page.$("button[title=\"Demographics\"]");
    await DemographicsTab.click();
    await page.waitForNavigation({ waitUntil: 'load' });
   
    // Get Demographics API
    await page.reload();
    const demographicsAPI = await page.waitForResponse(resp => resp.url().includes('/api/subject_demographics') && resp.status() === 200); 
    const demographicsJSON = await demographicsAPI.json();
    //console.log(demographicsJSON.data);
    const demographicsData = demographicsJSON.data[0];

    // Checking General Demographics
    console.log("Checking General Demographics...");

    const demoInputs = await page.$$("#General\\ Demographics > div > label > input");
    
    //DOB
    const DOBval = await demoInputs[0].getProperty("value");
    const DOBText = await DOBval.jsonValue();
    if(DOBText == demographicsData["dob"].substring(0, 10)){
        console.log("Passed - DOB");
    }else{
        console.log("Failed - DOB");
    }

    //Age
    await checkEqual(demoInputs[1], demographicsData['age'], "Age");

    //Sex at Birth
    const sexEntry = await page.$("#demographic_sex_at_birth")
    await checkEqual(sexEntry, demographicsData['demographic_sex_at_birth'], "Sex at Birth");

    //Gender
    const genderEntry = await page.$("#demographic_gender");
    await checkEqual(genderEntry, demographicsData['demographic_gender'], "Gender");

    //Marital Status
    const maritalEntry = await page.$("#demographic_marital_status_combo");
    await checkEqual(maritalEntry, demographicsData['demographic_marital_status_combo'], "Marital Status");

    //Handedness
    const handedEntry = await page.$("#demographic_handedness");
    await checkEqual(handedEntry, demographicsData["demographic_handedness"], "Handedness");

    //Occupation
    await checkEqual(demoInputs[2], demographicsData["subject_occupation"], "Occupation");

    //Veteran
    const veteranEntry = await page.$("#veteran");
    await checkEqual(veteranEntry, demographicsData["veteran"], "Veteran");
    
    //Race
    const raceEntry = await page.$("#demographic_race");
    await checkEqual(raceEntry, demographicsData["demographic_race"], "Race");

    //Race(Other)
    await checkEqual(demoInputs[3], demographicsData["demographic_race_additional"], "Race(Other)");

    //Hispanic?
    const hispanicEntry = await page.$("#hispanic");
    await checkEqual(hispanicEntry, demographicsData["hispanic"], "Hispanic");

    //If yes, origin
    const originEntry = await page.$("#demographic_country_origin");
    await checkEqual(originEntry, demographicsData["demographic_country_origin"], "If yes, origin");

    //Education Years
    const eduYrsEntry = await page.$("input[name=\"education_level\"]");
    await checkEqual(eduYrsEntry, demographicsData["education_level"], "Education Years");

    //Highest achieved level of education
    const edLevelEntry = await page.$("#education_highest");
    await checkEqual(edLevelEntry, demographicsData["education_highest"], "Highest Achieved Level of Education");

    //Language Information
    console.log("Checking Language Information...");
    const langProfEntry = await page.$("#demographic_language_1");
    const degProfEntry = await page.$('#demographic_language_1_degree');
    const lang2Entry = await page.$("#demographic_language_2");
    const degProf2Entry = await page.$("#demographic_language_2_degree");
    const lang3Entry = await page.$("#demographic_language_3");
    const degProf3Entry = await page.$("#demographic_language_3_degree");
    const langTestEntry = await page.$("#demographic_language_testing");
    const langInformEntry = await page.$("#demographic_language_caregiver");
    const langProvidEntry = await page.$("#subject_contact_type");

    const langInfoEntries = [langProfEntry, degProfEntry, lang2Entry, degProf2Entry, lang3Entry, degProf3Entry, langTestEntry, langInformEntry, langProvidEntry];
    const langInfoAPIVals = [demographicsData["demographic_language_1"], demographicsData["demographic_language_1_degree"], demographicsData["demographic_language_2"], demographicsData["demographic_language_2_degree"], demographicsData["demographic_language_3"], demographicsData["demographic_language_3_degree"], demographicsData["demographic_language_testing"], demographicsData["demographic_language_caregiver"], demographicsData["subject_contact_type"]];
    const langInfoLabels = ["Language of Proficiency", "Degree of Proficiency", "Other Language Known #2", "Degree of Proficiency", "Other Language Known #3", "Degree of Proficiency", "Language of Testing", "Language of Informat", "Language Info provided by"];
    
    await checkEqualMultVals(langInfoEntries, langInfoAPIVals, langInfoLabels);

    //Medical Hx
    //Cognitive Scores Summary
    //Registry

    const registryTab = await page.$("button[title=\"Registry\"]");
    await registryTab.click();
    //await page.waitForNavigation({ waitUntil: 'load' });
    // Get Registry API

    //await page.reload();
    const registryAPI = await page.waitForResponse(resp => resp.url().includes('/api/subject_registry') && resp.status() === 200); 
    const registryJSON = await registryAPI.json();
    //console.log(registryJSON.data);
    const registryData = registryJSON.data[0];

    //Registry Profile

    //Longitudinal Tab
    console.log("Checking Longitiudinal Tab...");
    const longTab = await page.$("button[title=\"Longitudinal\"]");
    await longTab.click();

    //Get Longitudinal API
    const longAPI = await page.waitForResponse(resp => resp.url().includes('/api/longitudinal') && resp.status() === 200); 
    const longJSON = await longAPI.json();
    //console.log(longJSON.data);
    const longData = longJSON.data[0];

    //Longitudinal Consents
    const longConVerEntry = await page.$("#demographic_consent_version");
    const signDateEntry = await page.$("input[name=\"demographic_consent_version_date\"]");
    const autsignEntry = await page.$("#demographic_procedure_agree_consent_autopsy_signed");
    const mriconEntry = await page.$("#demographic_procedure_agree_consent_imaging_signed");
    const lpcon = await page.$("#demographic_procedure_agree_lumbar_puncture_signed");

    const longConEntries = [longConVerEntry, signDateEntry, autsignEntry, mriconEntry,lpcon];
    const longConAPIVals = [longData["demographic_consent_version"], longAPI["demographic_consent_version_date"], longData["demographic_procedure_agree_consent_autopsy_signed"], longData["demographic_procedure_agree_consent_imaging_signed"], longData["demographic_procedure_agree_lumbar_puncture_signed"]];
    const longConLabels = ["Longitude Consent Version", "Signed Date", "Autopsy Consent Signed", "MRI Consent Signed", "LP Consent Signed"]

    await checkEqualMultVals(longConEntries, longConAPIVals, longConLabels);

    //Feedback Preferences
    const partKnowDxEntry = await page.$("#wants_diagnosis");
    const partKnowNeuEntry = await page.$("#wants_neuropsych");
    const partFeedEntry = await page.$("input[name=\"feedback_to\"]");
    const partFeedEmailEntry = await page.$("#feedback_by_email");
    const adrcRecEntry = await page.$("#release_records_signed");
    const clinAuthEntry = await page.$("#release_records_clinician");

    const feedEntries = [partKnowDxEntry, partKnowNeuEntry, partFeedEntry, partFeedEmailEntry, adrcRecEntry, clinAuthEntry];
    const feedAPIVals = [longData["wants_diagnosis"], longData["wants_neuropsych"], longData["feedback_to"], longData["feedback_by_email"], longData["release_records_signed"], longData["release_records_clinician"]];
    const feedLabels = ["Participant wants to know Dx", "Participant wants to know Neuropsych", "Participant feedback to", "Participant feedback by e-mail", "ADRC records/summary report to clinician", "Clinician authroized to recieve records/summary report"];

    await checkEqualMultVals(feedEntries, feedAPIVals, feedLabels);

    //Scheduling Details

    //Dates

    //TO DO: skipped UDS Entry Date, Last Visit Date, and Next Appointment because confused on how to change value
    const nextADRCEntry = await page.$("input[name=\"adrc_year\"]");
    const visitNoteEntry = await page.$("textarea[name=\"visit_notes\"]");
    const studyPartEntry = await page.$("input[name=\"informant\"]");
    const 





    

    // Modify a unique type of field (e.g. 1 text field, 1 text area field, 1 date field, etc.) under each tab, refresh the page, and validate that the changed value is kept

    const checkbox = await page.$$('input[type="checkbox"]'); // checkbox field
    
    await checkbox[2].click();

    const textarea = await page.$('textarea'); // textarea field
    await textarea.type("sample text");

    const text = await page.$$('input[type="text"]'); // text field
    await text[6].type("sample text 2");
    
    // Verify that a file is downloaded when the buttons are pressed for each report on the subject page
    // Registry - Print Autopsy Report - greyed out/unclickable
    

    // Longitudinal - Print A1 Addendum Button
  
    const buttons = await page.$$('button'); 
    await buttons[7].click();   // go to Longitudinal Tab
    await page.waitForNavigation({ waitUntil: 'load' });

    const pdfButtons = await page.$$('button[class="btn btn-padding self-end"]');
    await pdfButtons[0].click(); //Click on print A1 Addendum Button

    // Read PDF file
    const fileName = "Addendum_" + "8352" + "_null" + ".pdf"; // A1 Addendum PDF Name
    const filePath = path.join("/Users/cat/", "Downloads", fileName);
    //   /Users/cat/Downloads/Addendum_8352_null.pdf

    try{
        await fs.readFile(filePath, "utf-8");
        console.log("Successfully downloaded A1 Addendum");
    }catch (error){
        console.log("Error - Failed to download A1 Addendum");
    }

    // Longitudinal - Print DWS Report
    await pdfButtons[1].click(); //Print DWS Report
    const fileDWSName = "DWS_8352_0.pdf";
    const fileDWSPath = path.join("/Users/cat/", "Downloads", fileDWSName);
    try{
        await fs.readFile(fileDWSPath, "utf-8");
        console.log("Succesfully downloaded DWS Report");
    }catch (error){
        console.log("Error - Failed to download DWS Report");
    }
    // const f= new File(filePath);
    // if(f.exists() && f.isFile()){
    //     console.log("Successfully downloaded (Longitudinal) A1 Addendum");
    // }else{
    //     console.log("Failed to download (Longitudinal) A1 Addendum");
    // }
    // console.log('File Read');

    //await delay(4000);
    
    // Protocols Assigned - Old Pending Protocols Assigned
    const tabs = await page.$$('button');
    await tabs[9].click(); // Go to Protocols Assigned Tab
    await page.waitForNavigation({ waitUntil: 'load' });

    const pdfButtonsProtAssigned = await page.$('#protoAssignHeader > div > div:nth-child(1) > div > a');
    await pdfButtonsProtAssigned.click(); // click on Old Pending Protocols Assigned Button

    const fileProtAssigned = "old_pending_protocols_assigned.csv";
    const fileProtAssignedPath = path.join("/Users/cat/", "Downloads", fileProtAssigned);
    try{
        await fs.readFile(fileProtAssignedPath, "utf-8");
        console.log("Succesfully downloaded Old Pending Protocols Assigned");
    }catch (error){
        console.log("Error - Failed to download Old Pending Protocols Assigned");
    }
    const navtabs = await page.$$('button');
    await navtabs[10].click(); // Go to Recruitments Tab
    await page.waitForNavigation({ waitUntil: 'load' });

    // Recruitment - Participant summary sheet
    const recruitButtons = await page.$$('button[class="btn btn-padding self-end"]');
    await recruitButtons[0].click() // click on Participant Summary Sheet Button
    const filePartSummSheet = "2024-Template_Fax_Cover_Sheet.docx";
    const filePartSummSheetPath = path.join("/Users/cat/", "Downloads", filePartSummSheet);
    try{
        await fs.readFile(filePartSummSheetPath, "utf-8");
        console.log("Succesfully downloaded Participant Summary Sheet");
    }catch (error){
        console.log("Error - Failed to download Participant Summary Sheet");
    }

    // Recruitment - Fax Sheet
    await recruitButtons[1].click() // click on Fax Sheet Button
    const fileFaxSheet = "2024-Template_Fax_Cover_Sheet.docx";
    const fileFaxSheetPath = path.join("/Users/cat/", "Downloads", fileFaxSheet);
    try{
        await fs.readFile(fileFaxSheetPath, "utf-8");
        console.log("Succesfully downloaded Fax Sheet");
    }catch (error){
        console.log("Error - Failed to download Fax Sheet");
    }
    await browser.close();
  }
  main();