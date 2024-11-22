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
//Can Delete Later
function delay(time) {
    return new Promise(function(resolve) { 
        setTimeout(resolve, time)
    });
 }
async function main() {
    // Go to website on dev server
    const browser = await puppeteer.launch({headless: false, defaultViewport: { width: 1280, height: 800 }});
    const page = await browser.newPage();
   
    await page.goto('http://localhost:3000/', {waitUntil: 'networkidle2', timeout:5000});
   
    // Navigate to the participants page and click on the search dropdown. Check that there are at least 10 options
    
    await page.waitForSelector('nav');
    const links = await page.$$('a');
   
    await links[2].click();  // link[2] refers to the link for participants in the navbar
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItems = await page.$$eval('#subjectSearchList > option', element => element.length);
    if(numItems >= 10){
        console.log("Passed - at least 10 options in Participants Page Dropdown");
    }else{
        console.log("Failed - at least 10 options in Participants Page Dropdown");
    }
    
    // Navigate to the protocol page and professional contacts page as well and check dropdown for options
    const linksForProtocol = await page.$$('a');
    await linksForProtocol[1].click();
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItemsProtocol = await page.$$eval('#protocolSearchList > option', element => element.length);
    if(numItemsProtocol >= 10){
        console.log("Passed - at least 10 options in Protocols Page Dropdown");
    }else{
        console.log("Failed - at least 10 options in Participants Page Dropdown");
    }
    const linksForProfContacts = await page.$$('a');
    await linksForProfContacts[3].click();
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItemsProfContacts = await page.$$eval('#subjectSearchList > option', element => element.length);
    if(numItemsProfContacts >= 10){
        console.log("Passed - at least 10 options in Professional Contacts Page Dropdown");
    }else{
        console.log("Failed - at least 10 options in Professional Contacts Page Dropdown");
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
    const firstNameEntry = await page.$("input[name=\"first_name\"]");
    const middleNameEntry = await page.$("input[name=\"middle_name\"]");
    const lastNameEntry = await page.$("input[name=\"last_name\"]");
    const regIDEntry = await page.$("input[name=\"registry_id\"]");
    const regProtStatEntry = await page.$("input[name=\"registry_status\"]");
    const regProtDateEntry = await page.$("input[name=\"registry_date\"]");
    const adrcLongIDEntry = await page.$("input[name=\"long_id\"]");
    const adrcLongStatEntry = await page.$("input[name=\"long_status\"]");
    const adrcDateEntry = await page.$("input[name=\"long_date\"]");

    const partHeaderEntries = [firstNameEntry, middleNameEntry, lastNameEntry, regIDEntry, regProtStatEntry, regProtDateEntry, adrcLongIDEntry, adrcLongStatEntry, adrcDateEntry];
    const partHeaderAPIVals = [subjectData['first_name'], subjectData['middle_name'], subjectData["last_name"], subjectData["registry_id"], subjectData["registry_status"], subjectData["registry_date"].substring(0, 10), subjectData["long_id"], subjectData["long_status"],subjectData["long_date"].substring(0, 10)];
    const partHeaderLabels = ["First Name", "Middle Name", "Last Name", "Registry Protocol ID", "Registry Protocol Status", "RP Status Change Date", "ADRC Long ID", "ADRC Long Status", "ADRC Status Change Date"];
    
    await checkEqualMultVals(partHeaderEntries, partHeaderAPIVals, partHeaderLabels);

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
    const DOBEntry = await page.$("input[name=\"dob\"]");
    const ageEntry = await page.$("input[name=\"age\"]");
    const sexEntry = await page.$("#demographic_sex_at_birth");
    const genderEntry = await page.$("#demographic_gender");
    const maritalEntry = await page.$("#demographic_marital_status_combo");
    const handedEntry = await page.$("#demographic_handedness");
    const ocupEntry = await page.$("input[name=\"subject_occupation\"]");
    const veteranEntry = await page.$("#veteran");
    const raceEntry = await page.$("#demographic_race");
    const raceOtheEntry = await page.$("input[name=\"demographic_race_additional\"]");
    const hispanicEntry = await page.$("#hispanic");
    const originEntry = await page.$("#demographic_country_origin");
    const eduYrsEntry = await page.$("input[name=\"education_level\"]");
    const edLevelEntry = await page.$("#education_highest");
    
    const demoEntries = [DOBEntry, ageEntry, sexEntry, genderEntry, maritalEntry, handedEntry, ocupEntry, veteranEntry, raceEntry, raceOtheEntry, hispanicEntry, originEntry, eduYrsEntry, edLevelEntry];
    const demoAPIVals = [demographicsData["dob"], demographicsData["age"], demographicsData['demographic_sex_at_birth'], demographicsData['demographic_gender'], demographicsData['demographic_marital_status_combo'], demographicsData["demographic_handedness"], demographicsData["subject_occupation"], demographicsData["veteran"], demographicsData["demographic_race"], demographicsData["demographic_race_additional"], demographicsData["hispanic"], demographicsData["demographic_country_origin"], demographicsData["education_level"], demographicsData["education_highest"]];
    const demoLabels = ["DOB", "Age", "Sex at Birth", "Gender", "Marital Status", "Handedness", "Occupation", "Veteran", "Race", "Race(Other)", "Hispanic", "If yes, origin", "Education Years", "Highest Achieved Level of Education"];

    await checkEqualMultVals(demoEntries, demoAPIVals, demoLabels);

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

    const exclAllEntry = await page.$("input[name=\"exclude_all_protocols\"]");
    const dateExclEntry = await page.$("input[name=\"exclude_all_date\"]");
    // TODO: could not find API call for Homebound, No Transportation, and Agree to release address to driver, so skipped
    const commExclEntry = await page.$("textarea[name=\"exclude_all_reason\"]");
    const NAARCCEntry = await page.$("input[name=\"naccid\"]");
    const GUIDEntry = await page.$("input[name=\"guid\"]");
    const UCSDMRNEntry = await page.$("input[name=\"ucsd_mrn\"]");
    const statRegEntry = await page.$("#subject_referred_status_combo");
    const enroDateEntry = await page.$("input[name=\"enrollment_date\"]");
    const statDateEntry = await page.$("input[name=\"subject_referred_status_date\"]");
    const studPartEntry = await page.$("#demographic_study_partner");
    const studPartIDEntry = await page.$("input[name=\"demographic_study_partner_adrc_long_id\"]");
    const agreeContEntry = await page.$("#demographic_study_partner"); //noticed same id as studPartEntry, check if that is supposed to happen
    const agreeSurgEntry = await page.$("#demographic_agree_consent_surrogate_signed");
    const surgDateEntry = await page.$("input[name=\"surrogate_date\"]");
    const surrNameEntry = await page.$("input[name=\"surrogate_name\"]");

    const regProfEntries = [exclAllEntry, dateExclEntry, commExclEntry, NAARCCEntry, GUIDEntry, UCSDMRNEntry, statRegEntry, enroDateEntry, statDateEntry, studPartEntry, studPartIDEntry, agreeContEntry, agreeSurgEntry, surgDateEntry, surrNameEntry];
    const regProfAPIVals = [registryData["exclude_all_protocols"], registryData["naccid"], registryData["guid"], registryData["ucsd_mrn"], registryData["subject_referred_status_combo"], registryData["enrollment_date"], registryData["subject_referred_status_date"], registryData["demographic_study_partner"], registryData["demographic_study_partner"], registryData["demographic_study_partner_adrc_long_id"], registryData["demographic_agree_consent_surrogate_signed"], registryData["surrogate_date"], registryData["surrogate_name"]];
    const regProfLabels = ["Exclude from ALL Studies", "Date Excluded", "Comments regarding Exclusion from ALL Studies", "NAACCR ID", "GUID", "UCSD MRN", "Status of Registry Protocol", "Enrollment Date", "Status Date", "Study Partner", "Study Partner ADRC LONG ID", "If caregiver, agreed to contact for caregiver study", "Agree to Surrogate (signed)", "Surrogate Date", "Surrogate Name"]; 

    await checkEqualMultVals(regProfEntries, regProfAPIVals, regProfLabels);

    //Agreements
    const lastUpdaEntry = await page.$("input[name=\"demographic_last_agreement_update_date\"]");
    const agreOutsEntry = await page.$("#demographic_agree_outside_contact");
    const agreMedsEntry = await page.$("#demographic_procedure_agree_experimental_medication");
    const agreBrainEntry = await page.$("#demographic_procedure_consent_autopsy");
    const agreEyeEntry = await page.$("#demographic_procedure_consent_autopsy_eyes\\ ");
    const agreCordEntry = await page.$("#demographic_procedure_consent_autopsy_chord");
    const agreeMRIEntry = await page.$("#demographic_procedure_agree_consent_imaging");
    const MRIContraEntry = await page.$("#demographic_procedure_agree_consent_imaging_con");
    const MRINoteEntry = await page.$("textarea[name=\"demographic_procedure_agree_consent_imaging_note\"]");
    const agreLPEntry = await page.$("#demographic_procedure_agree_lumbar_puncture");
    const LPContEntry = await page.$("#demographic_procedure_agree_lumbar_puncture_con");
    const LPNoteEntry = await page.$("textarea[name=\"demographic_procedure_agree_consent_lumbar_puncture_note\"]");
    const PETScanEntry = await page.$("#demographic_procedure_agree_consent_pet_imaging");
    const PETContEntry = await page.$("#demographic_procedure_agree_consent_pet_imaging_con");
    const PETNoteEntry = await page.$("textarea[name=\"demographic_procedure_agree_consent_pet_note\"]");
    const agreSaliEntry = await page.$("#demographic_procedure_agree_consent_saliva");
    const saliContrEntry = await page.$("#demographic_procedure_agree_consent_saliva_con");
    const saliNoteEntyr = await page.$("textarea[name=\"demographic_procedure_agree_consent_saliva_note\"]");
    const agreStooEntry = await page.$("#demographic_procedure_agree_consent_stool");
    const agrePWVEntry = await page.$("#demographic_procedure_agree_consent_tcd_pwv");

    const agreEntries = [lastUpdaEntry, agreOutsEntry, agreMedsEntry, agreBrainEntry, agreEyeEntry, agreCordEntry, agreeMRIEntry, MRIContraEntry, MRINoteEntry, agreLPEntry, LPContEntry, LPNoteEntry, PETScanEntry, PETContEntry, PETNoteEntry, agreSaliEntry, saliContrEntry, saliNoteEntyr, agreStooEntry, agrePWVEntry];
    const agreAPIVals = [registryData["demographic_last_agreement_update_date"], registryData["demographic_agree_outside_contact"], registryData["demographic_procedure_agree_experimental_medication"], registryData["demographic_procedure_consent_autopsy"], registryData["demographic_procedure_consent_autopsy_eyes"],  registryData["demographic_procedure_consent_autopsy_chord"], registryData["demographic_procedure_agree_consent_imaging"], registryData["demographic_procedure_agree_consent_imaging_con"], registryData["demographic_procedure_agree_consent_imaging_note"], registryData["demographic_procedure_agree_lumbar_puncture"], registryData["demographic_procedure_agree_lumbar_puncture_con"], registryData["demographic_procedure_agree_consent_lumbar_puncture_note"], registryData["demographic_procedure_agree_consent_pet_imaging"], registryData["demographic_procedure_agree_consent_pet_imaging_con"], registryData["demographic_procedure_agree_consent_pet_note"], registryData["demographic_procedure_agree_consent_saliva"], registryData["demographic_procedure_agree_consent_saliva_con"], registryData["demographic_procedure_agree_consent_saliva_note"], registryData["demographic_procedure_agree_consent_stool"], registryData["demographic_procedure_agree_consent_tcd_pwv"]];
    const agreLabels = ["Last Updated", "Agree to Outside Studies", "Agree to Experimental Meds", "Agree to Brain Donation", "Agree to Eye Donation", "Agree to Cord Donation", "Agree to MRI Scan", "MRI contraindication", "MRI NOTE", "Agree to LP Scan", "LP contraindiction", "LP NOTE", "Agree to PET Scan", "PET contraindiction", "PET NOTE", "Agree to Saliva", "Saliva contraindiction", "Saliva NOTE", "Agree to Stool", "Agree to PWV"]

    await checkEqualMultVals(agreEntries, agreAPIVals, agreLabels);

    //Death
    const dodEntry = await page.$("input[name=\"dod\"]");
    const timeDeadEntry = await page.$("input[name=\"time_died\"]");
    const autoDoneEntry = await page.$("#autopsy");
    const autoLettDateEntry = await page.$("input[name=\"autopsy_letter_date_sent\"]");
    const causDeathEntry = await page.$("input[name=\"cause_of_death\"]");
    const deathLocaEntry = await page.$("input[name=\"where_died\"]");
    const bodyDonaEntry = await page.$("#demographic_procedure_agree_body_donation");
    const PATHIDEntry = await page.$("input[name=\"path_id\"]");
    const nonADRCAutoEntry = await page.$("input[name=\"non_adc_autopsy\"]");
    const deatAutoNoteEntry = await page.$("textarea[name=\"death_autopsy_notes\"]");

    const deathEntries = [dodEntry, timeDeadEntry, autoDoneEntry , autoLettDateEntry, causDeathEntry, deathLocaEntry, bodyDonaEntry, PATHIDEntry, nonADRCAutoEntry, deatAutoNoteEntry];
    const deathAPIVals = [registryData["dod"], registryData["time_died"], registryData["autopsy"], registryData["autopsy_letter_date_sent"], registryData["cause_of_death"], registryData["where_died"], registryData["demographic_procedure_agree_body_donation"], registryData["path_id"], registryData["non_adc_autopsy"], registryData["death_autopsy_notes"]];
    const deathLabels = ["Date of Death", "Time of Death", "Autopsy Done", "Autopsy Letter-Date Sent", "Cause of Death", "Death Location", "Body Donation Interest", "PATH ID", "non-ADRC Autopsy", "Death/Autopsy Notes"];

    await checkEqualMultVals(deathEntries, deathAPIVals, deathLabels);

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

    //commented out because could not find matching API value
    //const nextADRCEntry = await page.$("input[name=\"adrc_year\"]");
    const visitNoteEntry = await page.$("textarea[name=\"visit_notes\"]");
    const studyPartEntry = await page.$("input[name=\"informant\"]");
    const dualLangEntry = await page.$("input[name=\"dual_language_testing_required\"]");
    const fdtModEntry = await page.$("#ftd_forms");
    const dlbModEntry = await page.$("#dlb_forms");
    const downModEntry = await page.$("#downs_module_needed");
    const affCentEntry = await page.$("#subject_status_adrc_xfer_name");
    const affAnothEntry = await page.$("#subject_status_adrc_xfer");
    const affTypeEntry = await page.$("#subject_status_adrc_xfer_direction");

    const schedDetEntries = [visitNoteEntry, studyPartEntry, dualLangEntry, fdtModEntry, dlbModEntry, downModEntry, affCentEntry, affAnothEntry, affTypeEntry]
    const schedDetAPIVals = [longData["informant"], longData["dual_language_testing_required"], longData["ftd_forms"], longData["dlb_forms"], longData["downs_module_needed"], longData["subject_status_adrc_xfer_name"], longData["subject_status_adrc_xfer"], longData["subject_status_adrc_xfer_direction"]];
    const schedDetLabels = ["Visit Scheduling Notes/ Considerations", "Study partner ADRC#", "Dual Language Testing Required", "FTD Module Needed", "DLB Module Needed", "Down Syndrome Module Needed", "Affiliated Center Name", "Affiliated with another center", "Affiliation Type"]

    await checkEqualMultVals(schedDetEntries, schedDetAPIVals, schedDetLabels);

    //Recruitment Tab

    console.log("Checking Recruitment Tab...");
    const recruitTab = await page.$("button[title=\"Recruitment\"]");
    await recruitTab.click();

    //Get Recruitment API
    const recruitAPI = await page.waitForResponse(resp => resp.url().includes('/api/subject_recruitment') && resp.status() === 200); 
    const recruitJSON = await recruitAPI.json();
    //console.log(longJSON.data);
    const recruitData = recruitJSON.data[0];

    //Referral Source
    const callHearEntry = await page.$("#referral_source_combo");
    const callNonProfEntry = await page.$("#referral_is_nonprof_combo");
    const inviCallEntry = await page.$("#facilitating_program_combo");
    const initContEntry = await page.$("input[name=\"initial_contact_date\"]");
    const clinNameEntry = await page.$("#referring_clinician_name");
    const refSourEntry = await page.$("textarea[name=\"referral_comments\"]");
    const contAvailEntry = await page.$("textarea[name=\"comments\"]");

    const refSourEntries = [callHearEntry, callNonProfEntry, inviCallEntry, initContEntry, clinNameEntry, refSourEntry, contAvailEntry];
    const refSourAPIVals = [recruitData["referral_source_combo"], recruitData["referral_is_nonprof_combo"], recruitData["facilitating_program_combo"], recruitData["initial_contact_date"], recruitData["referring_clinician_name"], recruitData["referral_comments"], recruitData["comments"]];
    const refSourLabels = ["How did Caller hear about ADRC?", "Did Caller hear about this from a non-professional (family, friend, coworker)?", "INITIATION of Caller's research inquiry/involvement was facilitated by?", "Date Initial Contact", "Clinician Name", "Comments about Referral Source or Research Inquiry", "Comments regarding Contact Availability" ]

    await checkEqualMultVals(refSourEntries, refSourAPIVals, refSourLabels);    
    //Medical Records

    const authSub1Entry = await page.$("input[name=\"med_record_packet_mailed_date_1\"]");
    const authSub2Entry = await page.$("input[name=\"med_record_packet_mailed_date_2\"]");
    const authSubRecEntry = await page.$("input[name=\"med_record_signed_auth_receive_date\"]");
    const datePermEntry = await page.$("input[name=\"med_record_permission_receive_date\"]");
    const dateLettEntry = await page.$("input[name=\"med_record_enrollment_status_send_date\"]");

    const medRecEntries = [authSub1Entry, authSub2Entry, authSubRecEntry, datePermEntry, dateLettEntry];
    const medRecAPIVals = [recruitData["med_record_packet_mailed_date_1"], recruitData["med_record_packet_mailed_date_2"], recruitData["med_record_signed_auth_receive_date"], recruitData["med_record_permission_receive_date"], recruitData["med_record_enrollment_status_send_date"]];
    const medRecLabels = ["Authorization / Packet Submit 1", "Authorization / Packet Submit 2", "Authorization / Packet Recieved", "Date written permission to provide Referring Clinician with Enrollment Status form received", "Date letter with Enrollment Status sent to Referring Clinician"];

    await checkEqualMultVals(medRecEntries, medRecAPIVals, medRecLabels);   

    // Modify a unique type of field (e.g. 1 text field, 1 text area field, 1 date field, etc.) under each tab, refresh the page, and validate that the changed value is kept

    const registryTab2 = await page.$("button[title=\"Registry\"]");
    await registryTab2.click();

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