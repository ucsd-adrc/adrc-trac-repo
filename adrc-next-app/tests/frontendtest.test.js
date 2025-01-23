const fs = require('fs').promises;
const { time } = require('console');
const path = require('path');
const puppeteer = require("puppeteer");
const timeout = 15000;
// Helper Functions

// Check if an entry is equal to a true value
async function checkEquality(currEntry, truVal){
    const currVal = await currEntry.getProperty("value");
    const currText = await currVal.jsonValue();
    if(truVal != null){
        expect(currText).toBe(truVal.toString());
    }else{
        expect(currText).toBe("null");
    }
}
// Check if multiple entries are equal to a list of values
async function checkEqualityMultVals(currEntries, truVals, categories){
    const length = currEntries.length;
    for(let i = 0; i < length; i++){
        return checkEquality(currEntries[i], truVals[i], categories[i]);
    }
}
function delay(time) {
    return new Promise(function(resolve) { 
        setTimeout(resolve, time)
    });
 }
beforeAll(async () => {
    await page.goto(URL, {waitUntil: 'domcontentloaded'}); 
    await delay(2000);
    //document.querySelector("#_login_input_elements > div.b-container > input.sso-button")
    const signButton = await page.$$("input[class=\"sso-button\"]");
    await signButton[0].click();
    await delay(2000);
    
}, 15000);
/*
describe('Test page title and header', () => {test('page title', async () => {const title = await page.title(); expect(title).toBe("ADRC DBS"); 
}, timeout); 
test('Header', async () => { 
const headerOne = await page.$("body > nav > ol > li:nth-child(1) > a"); 
const header = await page.evaluate(headerOne => headerOne.innerHTML, headerOne); expect(header).toBe("Home"); 
}, timeout); 
});
*/

describe('Navigate to each page, click on the search dropdown, and check if there are at least 10 options', () => {test('Participants', async () => {
    await page.waitForSelector('nav');
    const links = await page.$$('a');
    await links[2].click();  // link[2] refers to the link for participants in the navbar
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItems = await page.$$eval('#subjectSearchList > option', element => element.length);
    expect(numItems).toBeGreaterThanOrEqual(10);
}, timeout); 
test('Protocols', async () =>{
    const links = await page.$$('a');
    await links[1].click();
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItems = await page.$$eval('#protocolSearchList > option', element => element.length);
    expect(numItems).toBeGreaterThanOrEqual(10);
}, timeout);
test('Professional Contacts', async () =>{
    const links = await page.$$('a');
    await links[3].click();
    await page.waitForNavigation({ waitUntil: 'load' });
    const numItems= await page.$$eval('#subjectSearchList > option', element => element.length);
    expect(numItems).toBeGreaterThanOrEqual(10);
}, timeout);
});

// Navigate to a specific subject within the participants page, wait until the "/subject" API call has returned, then check that the values for fields match against the expected (e.g. first name matches "1" last name matches "Blank")
describe("Header - Check if \"/api/subject\" API call has returned, and the values for the fields match", () => { 
    // Header
    let partHeaderEntries = [];
    let partHeaderAPIVals = [];
    let partHeaderLabels = ["First Name", "Middle Name", "Last Name", "Registry Protocol ID", "Registry Protocol Status", "RP Status Change Date", "ADRC Long ID", "ADRC Long Status", "ADRC Status Change Date"];

    beforeAll(async () =>{
        const linksFor4 = await page.$$('a');
        await linksFor4[2].click();
        await page.waitForNavigation({ waitUntil: 'load' });
    
        //get "/subject" API call return
        await page.reload();
        const subjectAPI = await page.waitForResponse(resp => resp.url().includes('/api/subject') && resp.status() === 200); 
        const responseJSON = await subjectAPI.json();
        const subjectData = responseJSON.data[0];
    
        const searchBar = await page.$("input");
        await searchBar.type("1) 1 BLANK");
    
        await page.waitForNavigation({ waitUntil: 'load' });
    
        //Gathering Values
        const firstNameEntry = await page.$("input[name=\"first_name\"]");
        const middleNameEntry = await page.$("input[name=\"middle_name\"]");
        const lastNameEntry = await page.$("input[name=\"last_name\"]");
        const regIDEntry = await page.$("input[name=\"registry_id\"]");
        const regProtStatEntry = await page.$("input[name=\"registry_status\"]");
        const regProtDateEntry = await page.$("input[name=\"registry_date\"]");
        const adrcLongIDEntry = await page.$("input[name=\"long_id\"]");
        const adrcLongStatEntry = await page.$("input[name=\"long_status\"]");
        const adrcDateEntry = await page.$("input[name=\"long_date\"]");
    
        partHeaderEntries = [firstNameEntry, middleNameEntry, lastNameEntry, regIDEntry, regProtStatEntry, regProtDateEntry, adrcLongIDEntry, adrcLongStatEntry, adrcDateEntry];
        partHeaderAPIVals = [subjectData['first_name'], subjectData['middle_name'], subjectData["last_name"], subjectData["registry_id"], subjectData["registry_status"], subjectData["registry_date"].substring(0, 10), subjectData["long_id"], subjectData["long_status"],subjectData["long_date"].substring(0, 10)];
        partHeaderLabels = ["First Name", "Middle Name", "Last Name", "Registry Protocol ID", "Registry Protocol Status", "RP Status Change Date", "ADRC Long ID", "ADRC Long Status", "ADRC Status Change Date"];
    }, timeout);
    describe("Header", () =>{
        for(let i = 0; i < 9; i++){
            test("" + partHeaderLabels[i], async () =>{
                await checkEquality(partHeaderEntries[i], partHeaderAPIVals[i]);
            }, timeout);
        }
    });
});
/*
describe("Contacts Tab - Check if corresponding API call has returned(\"/api/subject_demographics\"), and the values for fields match against expected", () =>{
    let contactEntries = [];
    let contactAPIVals = [];
    let contactLabels = ["First Name", "Middle Name", "Last Name", "Registry Protocol ID", "Registry Protocol Status", "RP Status Change Date", "ADRC Long ID", "ADRC Long Status", "ADRC Status Change Date"];
    beforeAll(async () =>{
        const contactsTab = await page.$("button[title=\"Contacts\"]");
        await contactsTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        await page.reload();
        const contactsAPI = await page.waitForResponse(resp => resp.url().includes('/api/contacts') && resp.status() === 200); 
        const contactsJSON = await contactsAPI.json();
        console.log(contactsJSON.data);
        const contactsData = contactsJSON.data[0];
        
    }, timeout);

});
*/
describe("Demographics Tab - Check if corresponding API call has returned(\"/api/subject_demographics\"), and the values for fields match against expected", () => { 
    // General Demographics Values
    let demoEntries = [];
    let demoAPIVals = [];
    const demoLabels = ["DOB", "Age", "Sex at Birth", "Gender", "Marital Status", "Handedness", "Occupation", "Veteran", "Education Years", "Highest Achieved Level of Education"];
    let raceEntry;
    let raceAPIVal;

    // Language Information Values
    let langInfoEntries = [];
    let langInfoAPIVals = [];
    const langInfoLabels = ["Language of Proficiency", "Degree of Proficiency", "Other Language Known #2", "Degree of Proficiency", "Other Language Known #3", "Degree of Proficiency", "Language of Testing", "Language of Informat", "Language Info provided by"];

    beforeAll(async () =>{
        const DemographicsTab = await page.$("button[title=\"Demographics\"]");
        await DemographicsTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        // Get Demographics API
        await page.reload();
        const demographicsAPI = await page.waitForResponse(resp => resp.url().includes('/api/subject_demographics') && resp.status() === 200); 
        const demographicsJSON = await demographicsAPI.json();
        //console.log(demographicsJSON.data);
        const demographicsData = demographicsJSON.data[0];

        // Retriving General Demographics Values
        const DOBEntry = await page.$("input[name=\"dob\"]");
        const ageEntry = await page.$("input[name=\"age\"]");
        const sexEntry = await page.$("#demographic_sex_at_birth");
        const genderEntry = await page.$("#demographic_gender");
        const maritalEntry = await page.$("#demographic_marital_status_combo");
        const handedEntry = await page.$("#demographic_handedness");
        const ocupEntry = await page.$("input[name=\"subject_occupation\"]");
        const veteranEntry = await page.$("#veteran");
        const eduYrsEntry = await page.$("input[name=\"education_level\"]");
        const edLevelEntry = await page.$("#education_highest");

        demoEntries = [DOBEntry, ageEntry, sexEntry, genderEntry, maritalEntry, handedEntry, ocupEntry, veteranEntry, eduYrsEntry, edLevelEntry];
        demoAPIVals = [demographicsData["dob"].substring(0, 10), demographicsData["age"], demographicsData['demographic_sex_at_birth'], demographicsData['demographic_gender'], demographicsData['demographic_marital_status_combo'], demographicsData["demographic_handedness"], demographicsData["subject_occupation"], demographicsData["veteran"], demographicsData["education_level"], demographicsData["education_highest"]];
        //demoLabels = ["DOB", "Age", "Sex at Birth", "Gender", "Marital Status", "Handedness", "Occupation", "Veteran", "Education Years", "Highest Achieved Level of Education"];

        //Race 
        const raceEntries = await page.$eval("#General\\ Demographics > div:nth-child(6) > div > div > div", el => el.textContent);
        raceEntry = raceEntries.split("×").filter(i => i);
        if(raceEntry[0] == "Select options..."){
            raceEntry = [];
        }
        //console.log("raceEntries length:" + raceEntries.length);
        raceAPIVal = demographicsData["demographic_race"];
        
        //Retrieving Language Information Values
        const langProfEntry = await page.$("#demographic_language_1");
        const degProfEntry = await page.$('#demographic_language_1_degree');
        const lang2Entry = await page.$("#demographic_language_2");
        const degProf2Entry = await page.$("#demographic_language_2_degree");
        const lang3Entry = await page.$("#demographic_language_3");
        const degProf3Entry = await page.$("#demographic_language_3_degree");
        const langTestEntry = await page.$("#demographic_language_testing");
        const langInformEntry = await page.$("#demographic_language_caregiver");
        const langProvidEntry = await page.$("#subject_contact_type");

        langInfoEntries = [langProfEntry, degProfEntry, lang2Entry, degProf2Entry, lang3Entry, degProf3Entry, langTestEntry, langInformEntry, langProvidEntry];
        langInfoAPIVals = [demographicsData["demographic_language_1"], demographicsData["demographic_language_1_degree"], demographicsData["demographic_language_2"], demographicsData["demographic_language_2_degree"], demographicsData["demographic_language_3"], demographicsData["demographic_language_3_degree"], demographicsData["demographic_language_testing"], demographicsData["demographic_language_caregiver"], demographicsData["subject_contact_type"]];
        //const langInfoLabels = ["Language of Proficiency", "Degree of Proficiency", "Other Language Known #2", "Degree of Proficiency", "Other Language Known #3", "Degree of Proficiency", "Language of Testing", "Language of Informat", "Language Info provided by"];
    }, timeout*2);
    describe("General Demographics", () =>{
        for(let i = 0; i < 10; i++){
            test("" + demoLabels[i], async () => {
                await checkEquality(demoEntries[i], demoAPIVals[i]);
            }, timeout);
        }
        test("Race", async () =>{
            expect(raceEntry).toStrictEqual(raceAPIVal);
        })

    });
    describe("Language Information", () =>{
        for(let i = 0; i < 9; i++){
            test("" + langInfoLabels[i], async () => {
                await checkEquality(langInfoEntries[i], langInfoAPIVals[i]);
            }, timeout);
        }
    });
});

describe("Registry Tab - Check if corresponding API call has returned(\"/api/subject_demographics\"), and the values for fields match against expected", () => { 
    // Registry Profile
    let regProfEntries  = [];
    let regProfAPIVals = [];
    let regProfLabels = ["Exclude from ALL Studies", "Date Excluded", "Comments regarding Exclusion from ALL Studies", "NAACCR ID", "GUID", "UCSD MRN", "Status of Registry Protocol", "Enrollment Date", "Status Date", "Study Partner", "Study Partner ADRC LONG ID", "If caregiver, agreed to contact for caregiver study", "Agree to Surrogate (signed)", "Surrogate Date", "Surrogate Name"]; 

    // Agreements
    let agreEntries = [];
    let agreAPIVals = [];
    let agreLabels = ["Last Updated", "Agree to Outside Studies", "Agree to Experimental Meds", "Agree to Brain Donation", "Agree to Eye Donation", "Agree to Cord Donation", "Agree to MRI Scan", "MRI contraindication", "MRI NOTE", "Agree to LP Scan", "LP contraindiction", "LP NOTE", "Agree to PET Scan", "PET contraindiction", "PET NOTE", "Agree to Saliva", "Saliva contraindiction", "Saliva NOTE", "Agree to Stool", "Agree to PWV"];

    // Death
    let deathEntries = [];
    let deathAPIVals = [];
    let deathLabels = ["Date of Death", "Time of Death", "Autopsy Done", "Autopsy Letter-Date Sent", "Cause of Death", "Death Location", "Body Donation Interest", "PATH ID", "non-ADRC Autopsy", "Death/Autopsy Notes"];

    beforeAll(async () =>{
        const registryTab = await page.$("button[title=\"Registry\"]");
        await registryTab.click();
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

        regProfEntries = [exclAllEntry, dateExclEntry, commExclEntry, NAARCCEntry, GUIDEntry, UCSDMRNEntry, statRegEntry, enroDateEntry, statDateEntry, studPartEntry, studPartIDEntry, agreeContEntry, agreeSurgEntry, surgDateEntry, surrNameEntry];
        regProfAPIVals = [registryData["exclude_all_protocols"], registryData["exclude_all_date"], registryData["exclude_all_reason"], registryData["naccid"], registryData["guid"], registryData["ucsd_mrn"], registryData["subject_referred_status_combo"], registryData["enrollment_date"].substring(0, 10), registryData["subject_referred_status_date"].substring(0, 10), registryData["demographic_study_partner"], registryData["demographic_study_partner_adrc_long_id"], registryData["demographic_study_partner"], registryData["demographic_agree_consent_surrogate_signed"], registryData["surrogate_date"], registryData["surrogate_name"]];
        //const regProfLabels = ["Exclude from ALL Studies", "Date Excluded", "Comments regarding Exclusion from ALL Studies", "NAACCR ID", "GUID", "UCSD MRN", "Status of Registry Protocol", "Enrollment Date", "Status Date", "Study Partner", "Study Partner ADRC LONG ID", "If caregiver, agreed to contact for caregiver study", "Agree to Surrogate (signed)", "Surrogate Date", "Surrogate Name"]; 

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

        agreEntries = [lastUpdaEntry, agreOutsEntry, agreMedsEntry, agreBrainEntry, agreEyeEntry, agreCordEntry, agreeMRIEntry, MRIContraEntry, MRINoteEntry, agreLPEntry, LPContEntry, LPNoteEntry, PETScanEntry, PETContEntry, PETNoteEntry, agreSaliEntry, saliContrEntry, saliNoteEntyr, agreStooEntry, agrePWVEntry];
        agreAPIVals = [registryData["demographic_last_agreement_update_date"].substring(0, 10), registryData["demographic_agree_outside_contact"], registryData["demographic_procedure_agree_experimental_medication"], registryData["demographic_procedure_consent_autopsy"], registryData["demographic_procedure_consent_autopsy_eyes"],  registryData["demographic_procedure_consent_autopsy_chord"], registryData["demographic_procedure_agree_consent_imaging"], registryData["demographic_procedure_agree_consent_imaging_con"], registryData["demographic_procedure_agree_consent_imaging_note"], registryData["demographic_procedure_agree_lumbar_puncture"], registryData["demographic_procedure_agree_lumbar_puncture_con"], registryData["demographic_procedure_agree_consent_lumbar_puncture_note"], registryData["demographic_procedure_agree_consent_pet_imaging"], registryData["demographic_procedure_agree_consent_pet_imaging_con"], registryData["demographic_procedure_agree_consent_pet_note"], registryData["demographic_procedure_agree_consent_saliva"], registryData["demographic_procedure_agree_consent_saliva_con"], registryData["demographic_procedure_agree_consent_saliva_note"], registryData["demographic_procedure_agree_consent_stool"], registryData["demographic_procedure_agree_consent_tcd_pwv"]];
        //const agreLabels = ["Last Updated", "Agree to Outside Studies", "Agree to Experimental Meds", "Agree to Brain Donation", "Agree to Eye Donation", "Agree to Cord Donation", "Agree to MRI Scan", "MRI contraindication", "MRI NOTE", "Agree to LP Scan", "LP contraindiction", "LP NOTE", "Agree to PET Scan", "PET contraindiction", "PET NOTE", "Agree to Saliva", "Saliva contraindiction", "Saliva NOTE", "Agree to Stool", "Agree to PWV"];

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

        deathEntries = [dodEntry, timeDeadEntry, autoDoneEntry , autoLettDateEntry, causDeathEntry, deathLocaEntry, bodyDonaEntry, PATHIDEntry, nonADRCAutoEntry, deatAutoNoteEntry];
        deathAPIVals = [registryData["dod"].substring(0, 10), registryData["time_died"], registryData["autopsy"], registryData["autopsy_letter_date_sent"].substring(0, 10), registryData["cause_of_death"], registryData["where_died"], registryData["demographic_procedure_agree_body_donation"], registryData["path_id"], registryData["non_adc_autopsy"], registryData["death_autopsy_notes"]];
    }, 50000);
    describe("Registry Profile", () =>{
        for(let i = 0; i < 15; i++){
            test("" + regProfLabels[i], async () =>{
                await checkEquality(regProfEntries[i], regProfAPIVals[i]);
            }, timeout);
        }
    });
    describe("Agreements", () =>{
        for(let i = 0; i < 20; i++){
            test("" + agreLabels[i], async () =>{
                await checkEquality(agreEntries[i], agreAPIVals[i]);
            }, timeout);
        }
    });
    describe("Death", () =>{
        for(let i = 0; i < 10; i++){
            test("" + deathLabels[i], async () =>{
                await checkEquality(deathEntries[i], deathAPIVals[i]);
            }, timeout);
        }
    });
});

describe("Longitudinal Tab - Check if corresponding API call has returned, and the values for fields match against expected", () => { 
    //Longitundial Consents
    let longConEntries = [];
    let longConAPIVals = [];
    const longConLabels = ["Longitude Consent Version", "Signed Date", "Autopsy Consent Signed", "MRI Consent Signed", "LP Consent Signed"];

    //Feedback Preferences
    let feedEntries = [];
    let feedAPIVals = [];
    const feedLabels = ["Participant wants to know Dx", "Participant wants to know Neuropsych", "Participant feedback to", "Participant feedback by e-mail", "ADRC records/summary report to clinician", "Clinician authroized to recieve records/summary report"];

    //Scheduling Details
    let schedDetEntries = [];
    let schedDetAPIVals = [];
    const schedDetLabels = ["Visit Scheduling Notes/ Considerations", "Study partner ADRC#", "Dual Language Testing Required", "FTD Module Needed", "DLB Module Needed", "Down Syndrome Module Needed", "Affiliated Center Name", "Affiliated with another center", "Affiliation Type"]

    beforeAll(async () =>{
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

    longConEntries = [longConVerEntry, signDateEntry, autsignEntry, mriconEntry,lpcon];
    longConAPIVals = [longData["demographic_consent_version"], longData["demographic_consent_version_date"].substring(0, 10), longData["demographic_procedure_agree_consent_autopsy_signed"], longData["demographic_procedure_agree_consent_imaging_signed"], longData["demographic_procedure_agree_lumbar_puncture_signed"]];
    //const longConLabels = ["Longitude Consent Version", "Signed Date", "Autopsy Consent Signed", "MRI Consent Signed", "LP Consent Signed"]

    //Feedback Preferences
    const partKnowDxEntry = await page.$("#wants_diagnosis");
    const partKnowNeuEntry = await page.$("#wants_neuropsych");
    const partFeedEntry = await page.$("input[name=\"feedback_to\"]");
    const partFeedEmailEntry = await page.$("#feedback_by_email");
    const adrcRecEntry = await page.$("#release_records_signed");
    const clinAuthEntry = await page.$("#release_records_clinician");

    feedEntries = [partKnowDxEntry, partKnowNeuEntry, partFeedEntry, partFeedEmailEntry, adrcRecEntry, clinAuthEntry];
    feedAPIVals = [longData["wants_diagnosis"], longData["wants_neuropsych"], longData["feedback_to"], longData["feedback_by_email"], longData["release_records_signed"], longData["release_records_clinician"]];
    //const feedLabels = ["Participant wants to know Dx", "Participant wants to know Neuropsych", "Participant feedback to", "Participant feedback by e-mail", "ADRC records/summary report to clinician", "Clinician authroized to recieve records/summary report"];

    //Scheduling Details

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

    schedDetEntries = [visitNoteEntry, studyPartEntry, dualLangEntry, fdtModEntry, dlbModEntry, downModEntry, affCentEntry, affAnothEntry, affTypeEntry]
    schedDetAPIVals = [longData["visit_notes"], longData["informant"], longData["dual_language_testing_required"], longData["ftd_forms"], longData["dlb_forms"], longData["downs_module_needed"], longData["subject_status_adrc_xfer_name"], longData["subject_status_adrc_xfer"], longData["subject_status_adrc_xfer_direction"]];
    // const schedDetLabels = ["Visit Scheduling Notes/ Considerations", "Study partner ADRC#", "Dual Language Testing Required", "FTD Module Needed", "DLB Module Needed", "Down Syndrome Module Needed", "Affiliated Center Name", "Affiliated with another center", "Affiliation Type"]
    }, 30000);
    describe("Longitudinal Consents", () =>{
        for(let i = 0; i < 5; i++){
            test("" + longConLabels[i], async () =>{
                await checkEquality(longConEntries[i], longConAPIVals[i]);
            }, timeout);
        }
    });
    describe("Feedback Preferences", () =>{
        for(let i = 0; i < 6; i++){
            test("" + feedLabels[i], async () =>{
                await checkEquality(feedEntries[i], feedAPIVals[i]);
            }, timeout);
        }
    });
    describe("Scheduling Details", () =>{
        for(let i = 0; i < 9; i++){
            test("" + schedDetLabels[i], async () =>{
                await checkEquality(schedDetEntries[i], schedDetAPIVals[i]);
            }, timeout);
        }
    });
});
describe("Recruitment Tab - Check if corresponding API call has returned(\"/api/subject_demographics\"), and the values for fields match against expected", () => { 
    // Referral Source
    let refSourEntries = [];
    let refSourAPIVals = [];
    const refSourLabels = ["How did Caller hear about ADRC?", "Did Caller hear about this from a non-professional (family, friend, coworker)?", "INITIATION of Caller's research inquiry/involvement was facilitated by?", "Date Initial Contact", "Clinician Name", "Comments about Referral Source or Research Inquiry", "Comments regarding Contact Availability"];

    //Medical Records
    let medRecEntries = [];
    let medRecAPIVals = [];
    const medRecLabels = ["Authorization / Packet Submit 1", "Authorization / Packet Submit 2", "Authorization / Packet Recieved", "Date written permission to provide Referring Clinician with Enrollment Status form received", "Date letter with Enrollment Status sent to Referring Clinician"];

    beforeAll(async () =>{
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

    refSourEntries = [callHearEntry, callNonProfEntry, inviCallEntry, initContEntry, clinNameEntry, refSourEntry, contAvailEntry];
    refSourAPIVals = [recruitData["referral_source_combo"], recruitData["referral_is_nonprof_combo"], recruitData["facilitating_program_combo"], recruitData["initial_contact_date"].substring(0, 10), recruitData["referring_clinician_name"], recruitData["referral_comments"], recruitData["comments"]];
    //const refSourLabels = ["How did Caller hear about ADRC?", "Did Caller hear about this from a non-professional (family, friend, coworker)?", "INITIATION of Caller's research inquiry/involvement was facilitated by?", "Date Initial Contact", "Clinician Name", "Comments about Referral Source or Research Inquiry", "Comments regarding Contact Availability"];

    //Medical Records

    const authSub1Entry = await page.$("input[name=\"med_record_packet_mailed_date_1\"]");
    const authSub2Entry = await page.$("input[name=\"med_record_packet_mailed_date_2\"]");
    const authSubRecEntry = await page.$("input[name=\"med_record_signed_auth_receive_date\"]");
    const datePermEntry = await page.$("input[name=\"med_record_permission_receive_date\"]");
    const dateLettEntry = await page.$("input[name=\"med_record_enrollment_status_send_date\"]");

    medRecEntries = [authSub1Entry, authSub2Entry, authSubRecEntry, datePermEntry, dateLettEntry];
    medRecAPIVals = [recruitData["med_record_packet_mailed_date_1"].substring(0, 10), recruitData["med_record_packet_mailed_date_2"], recruitData["med_record_signed_auth_receive_date"], recruitData["med_record_permission_receive_date"], recruitData["med_record_enrollment_status_send_date"].substring(0, 10)];

    }, 30000);
    describe("Referral Source", () =>{
        for(let i = 0; i < 7; i++){
            test("" + refSourLabels[i], async () =>{
                await checkEquality(refSourEntries[i], refSourAPIVals[i]);
            }, timeout);
        }
    });
    describe("Medical Records", () =>{
        for(let i = 0; i < 5; i++){
            test("" + medRecLabels[i], async () =>{
                await checkEquality(medRecEntries[i], medRecAPIVals[i]);
            }, timeout);
        }
    });
});

//Modify a unique type of field (e.g. 1 text field, 1 text area field, 1 date field, etc.) under each tab, refresh the page, and validate that the changed value is kept
//TODO
describe("Contacts - Modify fields and check if changed value is kept after refreshing the page", () => {
    let dropdownVal;
    let checkboxVal;
    let checkboxOldVal;
    let textVal;
    let textareaVal;
    beforeAll(async () =>{
        const tab = await page.$("button[title=\"Contacts\"]");
        await tab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        await delay(3000);

        await page.select("#relationship_with_subject", "Ex-spouse");
        const checkboxfield = await page.$("input[name=\"has_different_mailing_address\"]");
        checkboxOldVal = checkboxfield.checked;
        await checkboxfield.click();
        const textfield = await page.$("input[name=\"email_primary\"]");
        await textfield.click({clickCount: 3});
        await textfield.type(String.fromCharCode(8));
        await textfield.type("sampletext@gmail.com", {delay: 100});
        await page.keyboard.press('Enter')
        const textareafield = await page.$("textarea[name=\"comment\"]");
        await textareafield.click({clickCount: 3});
        await textareafield.type(String.fromCharCode(8));
        await textareafield.type("sample text");
        await page.keyboard.press('Enter'); //helps with page refreshing and data saving

        await delay(3000);
        await page.reload();
        await delay(3000);

        dropdownVal = await page.$eval("#relationship_with_subject", el => el.value);
        checkboxVal = await page.$eval("input[name=\"has_different_mailing_address\"]", el => el.checked);
        textVal = await page.$eval("input[name=\"email_primary\"]", el => el.value);
        textareaVal = await page.$eval("textarea[name=\"comment\"]", el => el.textContent);
    }, timeout*2);
    test("dropdown", async () => {
        expect(dropdownVal).toBe("Ex-spouse");
    });
    test("text", async () =>{
        expect(textVal).toMatch("sampletext@gmail.com");
    });
    test("textarea", async () =>{
        expect(textareaVal).toMatch("sample text");
    });
    test("checkbox", async () =>{
        expect(checkboxVal).toBe(!checkboxOldVal);
    });
});
//TODO
describe("Demographics - Modify fields and check if changed value is kept after refreshing the page", () =>{
    let dateVal;
    let dropdownVal;
    let textVal;
    let raceVal;
    beforeAll(async () =>{
        const tab = await page.$("button[title=\"Demographics\"]");
        await tab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        //const datefield = await page.$("input[name=\"dob\"]");
        await page.$eval("input[name=\"dob\"]", el => el.value = '');
        await page.type("input[name=\"dob\"]", "12122000", {delay: 100});

        const dropdownfield = await page.$("select[name=\"demographic_sex_at_birth\"]");
        await dropdownfield.select("Female");

        const textfield = await page.$("input[name=\"subject_occupation\"]");
        await textfield.click({clickCount: 3});
        await textfield.type(String.fromCharCode(8));
        await textfield.type("sample occupation");
        await page.keyboard.press('Enter');

        await delay(3000);

        //Race Entry
        const genDiv = await page.$("#General\\ Demographics");
        const removeButtons = await genDiv.$$("button");
        console.log("Length");
        console.log(removeButtons.length)
        if(removeButtons){
            await removeButtons.forEach(el => el.click());
        }
        const raceLabel = await page.$("label[for=\"demographic_race\"]");
        // await raceLabel.click();
        const raceInput = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div");
        await raceInput.click();
        const entryVal = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div.absolute.left-0.z-10.w-full.border.bg-white.shadow-lg > div > label:nth-child(2) > span");
        await entryVal.click();
        await raceLabel.click();


        //TODO : Check Race Value since different kind of input

        await delay(3000);
        await page.reload();
        await delay(3000);
        dateVal = await page.$eval("input[name=\"dob\"]", (input) => {
            return input.getAttribute("value");
        });
        dropdownVal = await page.$eval("select[name=\"demographic_sex_at_birth\"]", select => select.value);
        textVal = await page.$eval("input[name=\"subject_occupation\"]", el => el.getAttribute('value'));
        const raceEntries = await page.$eval("#General\\ Demographics > div:nth-child(6) > div > div > div", el => el.textContent);
        raceVal = raceEntries.split("×").filter(i => i);
        }, 30000);
    test("date field", async () =>{
        expect(dateVal).toBe("2000-12-12");
    }, timeout);
    test("dropdown field", async () =>{
        expect(dropdownVal).toBe("Female");
    }, timeout);
    test("text field", async () =>{
        expect(textVal).toMatch("sample occupation");
    }, timeout);
    test("race field", async () =>{
        expect(raceVal).toStrictEqual(["Black or African American"]);
    })
});
//TODO
describe("Medical Hx - Modify fields and check if changed value is kept after refreshing the page", () => {
    let dropdownVal;
    let textareaVal;
    beforeAll(async () =>{
        const tab = await page.$("button[title=\"Medical\\ Hx\"]");
        await tab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        const dropdownfield = await page.$("#ms_psychiatric_dx");
        await dropdownfield.select("Yes, within past year");

        const textareafield = await page.$("textarea[name=\"ad_disease_modifying_memo\"]");
        await textareafield.click({clickCount: 3});
        await textareafield.type(String.fromCharCode(8));
        await textareafield.type("sample text");
        //click off the field so data will save
        const labeltext = await page.$("label[for=\"ad_disease_modifying\"]");
        await labeltext.click();

        await delay(3000);
        await page.reload();
        await delay(3000);

        dropdownVal = await page.$eval("#ms_psychiatric_dx", select => select.value);
        const newtextareafield = await page.$("textarea[name=\"ad_disease_modifying_memo\"]");
        const currVal = await newtextareafield.getProperty("value");
        console.log(currVal);
        textareaVal = await (await currVal.jsonValue()).toString();
    }, timeout);
    test("dropdown field", async () =>{
        await expect(dropdownVal).toBe("Yes, within past year");
    }, timeout);
    test("textarea field", async () =>{
        await expect(textareaVal).toMatch("sample text");
    }, timeout);
});
//TODO - ask if necessary since page has no field inputs and only tables
// describe("Cognitive Profile - Modify fields and check if changed value is kept after refreshing the page", () => {
//     beforeAll(async () =>{
//         const tab = await page.$("button[title=\"Cognitive\\ Profile\"]");
//         await tab.click();
//         await page.waitForNavigation({ waitUntil: 'load' });
//     });
// });
//TODO
describe("Registry - Modify fields and check if changed value is kept after refreshing the page", () =>{
    let textVal;
    let textareaVal;
    let dateVal;
    let dropdownVal;
    let checkboxVal;
    beforeAll(async () =>{
        const tab = await page.$("button[title=\"Registry\"]");
        await tab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        const textfield = await page.$("input[name=\"naccid\"]");
        await textfield.click({clickCount: 3});
        await textfield.type(String.fromCharCode(8));
        await textfield.type("sample text", {delay: 100});

        const textareafield = await page.$("textarea[name=\"demographic_procedure_agree_consent_lumbar_puncture_note\"]");
        await textareafield.click({clickCount: 3});
        await textareafield.type(String.fromCharCode(8));
        await textareafield.type("sample text");
        //const datefield = await page.$("input[name=\"surrogate_date\"]");
        //await page.type(datefield, "12142000");
        const dropdownfield = await page.$("#subject_referred_status_combo");
        await dropdownfield.select("POST-CONSENT-PI DROPPED");
        //TODO: look up how to work select fields

        const checkboxfield = await page.$("input[name=\"is_notransportation\"]"); // No Transportation field
        await checkboxfield.click();

        await delay(3000);
        await page.reload();
        await delay(3000);
        
        textVal = await page.$eval("input[name=\"naccid\"]", (input) => {
            return input.getAttribute("value");
        });
        textareaVal = await page.$eval("textarea[name=\"demographic_procedure_agree_consent_lumbar_puncture_note\"]", el => el.textContent);
        // dateVal = await page.$eval("input[\"surrogate_date\"]", (input) => {
        //     return input.getAttribute("value");
        // });
        //dateVal = await page.$eval("input[\"surrogate_date\"]", el => el.textContent);
        dropdownVal = await page.$eval("#subject_referred_status_combo", select => select.value);
        checkboxVal = await page.$eval('input[name=\"is_notransportation\"]', checkbox => checkbox.checked);

    }, timeout);
    test("text field", async () =>{
        expect(textVal).toMatch("sample text");
    }, timeout);
    test("textarea field", async () =>{
        expect(textareaVal).toMatch("sample text");
    }, timeout);
    // test("date field", async () =>{
    //     expect(dateVal).toBe("12142000");
    // }, timeout);
    test("dropdown field", async () =>{
        expect(dropdownVal).toBe("POST-CONSENT-PI DROPPED");
    }, timeout);
    test("checkbox field", async () =>{
        expect(checkboxVal).toBe(false);
    })
});
//TODO
describe("Longitudinal - Modify fields and check if changed value is kept after refreshing the page", () => {
    let dropdownVal;
    let textareaVal;
    let dateVal;
    let numberVal;
    let textVal;
    let checkboxVal;
    beforeAll(async () =>{
        const tab = await page.$("button[title=\"Longitudinal\"]");
        await tab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        const dropdownfield = await page.$("#wants_diagnosis");
        await dropdownfield.select("Unknown");

        const textareafield = await page.$("textarea[name=\"visit_notes\"]");
        await textareafield.click({clickCount: 3});
        await textareafield.type(String.fromCharCode(8));
        await textareafield.type("sample text");

        //Signed Date
        //const datefield = await page.$("input[name=\"demographic_consent_version_date\"]");
        //await datefield.evaluate(input => input.value = '');
        await page.type("input[name=\"demographic_consent_version_date\"]", "12122000");

        const numberfield = await page.$("input[name=\"informant\"]");
        await numberfield.click({clickCount: 3});
        await numberfield.type(String.fromCharCode(8));
        await numberfield.type("10");

        //Participant feedback to
        const textfield = await page.$("input[name=\"feedback_to\"]");
        await textfield.click({clickCount: 3});
        await textfield.type(String.fromCharCode(8));
        await textfield.type("sample text");

        //Dual Language Testing Required
        const checkboxfield = await page.$("input[name=\"dual_language_testing_required\"]");
        await checkboxfield.click();

        await delay(3000);
        await page.reload();
        await delay(3000);

        dropdownVal = await page.$eval("#wants_diagnosis", select => select.value);
        textareaVal = await page.$eval("textarea[name=\"visit_notes\"]", el => el.textContent);
        dateVal = await page.$eval("input[name=\"demographic_consent_version_date\"]", select => select.value);
        numberVal = await page.$eval("input[name=\"informant\"]", el => el.value);
        textVal = await page.$eval("input[name=\"feedback_to\"]", el => el.value);
        checkboxVal = await page.$eval("input[name=\"dual_language_testing_required\"]", el => el.checked);
    }, timeout);
    test("dropdown field", async () =>{
        expect(dropdownVal).toBe("Unknown");
    }, timeout);
    test("textarea field", async () =>{
        expect(textareaVal).toMatch("sample text");
    }, timeout);
    test("text field", async () =>{
        expect(textVal).toMatch("sample text");
    })
    test("date field", async() =>{
        expect(dateVal).toBe("2000-12-12");
    });
    test("number field", async() =>{
        expect(numberVal).toBe("10");
    });
    test("checkbox field", async() => {
        expect(checkboxVal).toBe(false);
    })
    //TODO - ask if scheduling details date vals are supposed to be editable
});
//TODO - ASK if need to test since page is tables only
// describe("Procedure - Modify fields and check if changed value is kept after refreshing the page", () => {
//     beforeAll(async () =>{
//         const tab = await page.$("button[title=\"Procedure\"]");
//         await tab.click();
//         await page.waitForNavigation({ waitUntil: 'load' });
//     });
// });
//TODO - ASK if need to test since page is tables only
// describe("Protocols Assigned - Modify fields and check if changed value is kept after refreshing the page", () => {
//     beforeAll(async () =>{
//         const tab = await page.$("button[title=\"Protocols\\ Assigned\"]");
//         await tab.click();
//         await page.waitForNavigation({ waitUntil: 'load' });
//     });
// });
//TODO
describe("Recruitment - Modify fields and check if changed value is kept after refreshing the page", () => {
    let dropdownVal;
    let textareaVal;
    let dateVal;
    beforeAll(async () =>{
        const tab = await page.$("button[title=\"Recruitment\"]");
        await tab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        const dropdownfield = await page.$("#facilitating_program_combo");
        await dropdownfield.select("QOL-support group");

        const textareafield = await page.$("textarea[name=\"referral_comments\"]");
        await textareafield.click({clickCount: 3});
        await textareafield.type(String.fromCharCode(8));
        await textareafield.type("sample text");
        //TODO: date
        const datefield = await page.$("input[name=\"med_record_packet_mailed_date_1\"]");
        await datefield.evaluate(input => input.value = '');
        await datefield.type("12122000", {delay: 100});

        await delay(3000);
        await page.reload();
        await delay(3000);

        dropdownVal = await page.$eval("#facilitating_program_combo", select => select.value);
        textareaVal = await page.$eval("textarea[name=\"referral_comments\"]", el => el.textContent);
        dateVal = await page.$eval("input[name=\"med_record_packet_mailed_date_1\"]", (input) => {
            return input.getAttribute("value").substring(0.10);
        });
    }, timeout);
    test("dropdown field", async () =>{
        await expect(dropdownVal).toBe("QOL-support group");
    }, timeout);
    test("textarea field", async () =>{
        await expect(textareaVal).toMatch("sample text");
    }, timeout);
    test("date field", async () =>{
        await expect(dateVal).toBe("2000-12-12");
    }, timeout);
});

//Modify a unique type of field, navigate to a different tab, navigate back, and validate that the changed value is kept
describe("Modify a unique type of field, navigate to a different tab, navigate back, and validate that the changed value is kept", () => {
    let textareaContacts;
    let checkboxContacts;
    let checkboxOldValContacts;
    let dropdownContacts;
    let textContacts;

    let dropdownDemographics;
    let dateDemographics;
    let textDemographics;
    let raceDemographics;

    let dropdownMedHx;
    let textareaMedHx;

    let checkboxReg;
    let checkboxOldValReg;
    let dateReg;
    let textareaReg;
    let textReg;
    let dropdownReg;

    let dropdownLong;
    let dateLong;
    let textareaLong;
    let textLong;
    let numberLong;
    let checkboxLong;
    let checkboxOldValLong;

    let dropdownRecruit;
    let textareaRecruit;
    let dateRecruit;
    beforeAll(async () =>{
        //Contacts - dropdown, textarea, checkbox, email
        const contactsTab = await page.$("button[title=\"Contacts\"]");
        await contactsTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        const textareafieldCon = await page.$("textarea[name=\"comment\"]");
        await textareafieldCon.click({clickCount: 3});
        await textareafieldCon.type(String.fromCharCode(8));
        await textareafieldCon.type("sample text");
        const checkboxfieldCon = await page.$("input[name=\"has_different_mailing_address\"]");
        checkboxOldValContacts = checkboxfieldCon.checked;
        await checkboxfieldCon.click();
        const dropdownfieldCon = await page.$("#salutation");
        await dropdownfieldCon.select("Mr.");
        const textfieldCon = await page.$("input[name=\"email_primary\"]");
        await textfieldCon.click({clickCount: 3});
        await textfieldCon.type(String.fromCharCode(8));
        await textfieldCon.type("newtext@ucsd.edu");

        //
        await delay(3000);

        const demographicsTab = await page.$("button[title=\"Demographics\"]");
        await demographicsTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        //Handedness
        const dropdownfieldDem = await page.$("#demographic_handedness");
        await dropdownfieldDem.select("Right Handed");

        //DOB
        const datefieldDem = await page.$("input[name=\"dob\"]");
        await datefieldDem.type("05081678");

        //Occupation
        const textfieldDem = await page.$("input[name=\"subject_occupation\"]");
        await textfieldDem.click({clickCount: 3});
        await textfieldDem.type(String.fromCharCode(8));
        await textfieldDem.type("sample text");

        //Race Entry
        await delay(2000);
        // const genDiv = await page.$("#General\\ Demographics");
        // const removeButtons = await genDiv.$$("button")
        // await delay(1000);
        // // await removeButtons.click();
        // if(removeButtons){
        //     await removeButtons.forEach(el => el.click());
        //     await delay(1000);
        // }
        const raceLabel = await page.$("label[for=\"demographic_race\"]");
        const raceInput = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div");
        await raceInput.click();
        await delay(2000);
        const test = await page.$$("input[type=\"checkbox\"]");
        console.log("Test Length:")
        console.log(test.length);
        //await page.$$eval("input[type=\"checkbox\"]", checks => checks.forEach(c => c.checked = false));
        const removeVal = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div.absolute.left-0.z-10.w-full.border.bg-white.shadow-lg > div > label:nth-child(2) > span");
        await removeVal.click();
        await delay(3000);
        const entryVal = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div.absolute.left-0.z-10.w-full.border.bg-white.shadow-lg > div > label:nth-child(3) > input");
        await entryVal.click();
        await delay(1000);
        await raceLabel.click();

        await delay(3000);

        const medHxTab = await page.$("button[title=\"Medical Hx\"]");
        await medHxTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        const dropdownfieldMed = await page.$('#ad_symptomatic'); //Symptomatic
        await dropdownfieldMed.select("Unknown");

        const textareaMed = await page.$("textarea[name=\"ms_mci_dx_memo\"]");
        await textareaMed.click({clickCount: 3});
        await textareaMed.type(String.fromCharCode(8));
        await textareaMed.type("sample text");

        await delay(3000);

        const regTab = await page.$("button[title=\"Registry\"]");
        await regTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(3000);

        const checkboxfieldReg = await page.$("input[name=\"is_homebound\"]");
        checkboxOldValReg = checkboxfieldReg.checked;
        await checkboxfieldReg.click();
        //const datefieldReg = await page.$("input[name=\"autopsy_letter_date_sent\"]");
        await page.$eval("input[name=\"autopsy_letter_date_sent\"]", el => el.value = '');
        await page.type("input[name=\"autopsy_letter_date_sent\"]", "08101997");
        const textareafieldReg = await page.$("textarea[name=\"demographic_procedure_agree_consent_imaging_note\"]");
        await textareafieldReg.click({clickCount: 3});
        await textareafieldReg.type(String.fromCharCode(8));
        await textareafieldReg.type("sample text", {delay: 100});
        const textfieldReg = await page.$("input[name=\"surrogate_name\"]");
        await textfieldReg.click({clickCount: 3});
        await textfieldReg.type(String.fromCharCode(8));
        await textfieldReg.type("sample text", {delay: 100});
        const dropdownfieldReg = await page.$("#demographic_procedure_agree_consent_saliva");
        await dropdownfieldReg.select("Yes");
        await delay(3000);

        const longTab = await page.$("button[title=\"Longitudinal\"]");
        await longTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(3000);

        const dropdownfieldLong = await page.$("#downs_module_needed");
        await dropdownfieldLong.select("Yes");
        //const datefieldLong = await page.$("input[name=\"demographic_consent_version_date\"]");
        await page.type("input[name=\"demographic_consent_version_date\"]", "08101997");
        const textareafieldLong = await page.$("textarea[name=\"visit_notes\"]");
        await textareafieldLong.click({clickCount: 3});
        await textareafieldLong.type(String.fromCharCode(8));
        await textareafieldLong.type("text sample");
        const textfieldLong = await page.$("input[name=\"feedback_to\"]");
        await textfieldLong.click({clickCount: 3});
        await textfieldLong.type(String.fromCharCode(8));
        await textfieldLong.type("text sample");
        const numberfieldLong = await page.$("input[name=\"informant\"]");
        await numberfieldLong.click({clickCount: 3});
        await numberfieldLong.type(String.fromCharCode(8));
        await numberfieldLong.type("100");
        const checkboxfieldLong = await page.$("input[name=\"dual_language_testing_required\"]");
        checkboxOldValLong = checkboxfieldLong.checked;
        await checkboxfieldLong.click();

        const recruitmentTab = await page.$("button[title=\"Recruitment\"]");
        await recruitmentTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        const dropdownfieldRec = await page.$("#facilitating_program_combo");
        await dropdownfieldRec.select("Memory Screening - La Jolla");
        const textareafieldRec = await page.$("textarea[name=\"comments\"]");
        await textareafieldRec.click({clickCount: 3});
        await textareafieldRec.type(String.fromCharCode(8));
        await textareafieldRec.type("sample text");
        //const datefieldRec = await page.$("input[name=\"med_record_enrollment_status_send_date\"]");
        await page.$eval("input[name=\"med_record_enrollment_status_send_date\"]", el => el.value = '');
        await page.type("input[name=\"med_record_enrollment_status_send_date\"]", "08101997");

        const contactsTab2 = await page.$("button[title=\"Contacts\"]");
        await contactsTab2.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(3000);

        textareaContacts = await page.$eval("textarea[name=\"comment\"]", el => el.textContent);
        checkboxContacts = await page.$eval("input[name=\"has_different_mailing_address\"]", el => el.checked);
        dropdownContacts = await page.$eval("#salutation", el => el.value);
        textContacts = await page.$eval("input[name=\"email_primary\"]", el => el.value);

        const demographicsTab2 = await page.$("button[title=\"Demographics\"]");
        await demographicsTab2.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        await delay(3000);

        dropdownDemographics = await page.$eval("#demographic_handedness", el => el.value);
        dateDemographics = await page.$eval("input[name=\"dob\"]", el => el.value);
        textDemographics = await page.$eval("input[name=\"subject_occupation\"]", el => el.value);
        const raceEntries = await page.$eval("#General\\ Demographics > div:nth-child(6) > div > div > div", el => el.textContent);
        raceDemographics = raceEntries.split("×").filter(i => i);

        const medHxTab2 = await page.$("button[title=\"Medical Hx\"]");
        await medHxTab2.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        await delay(3000);

        dropdownMedHx = await page.$eval('#ad_symptomatic', el => el.value);
        textareaMedHx = await page.$eval("textarea[name=\"ms_mci_dx_memo\"]", el => el.value);

        const regTab2 = await page.$("button[title=\"Registry\"]");
        await regTab2.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(3000);

        checkboxReg = await page.$eval("input[name=\"is_homebound\"]", el => el.checked);
        dateReg = await page.$eval("input[name=\"autopsy_letter_date_sent\"]", el => el.value);
        textareaReg = await page.$eval("textarea[name=\"demographic_procedure_agree_consent_imaging_note\"]", el => el.value);
        textReg = await page.$eval("input[name=\"surrogate_name\"]", el => el.value);
        dropdownReg = await page.$eval("#demographic_procedure_agree_consent_saliva", el => el.value);

        const longTab2 = await page.$("button[title=\"Longitudinal\"]");
        await longTab2.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(5000);

        dropdownLong = await page.$eval("#downs_module_needed", el => el.value);
        dateLong = await page.$eval("input[name=\"demographic_consent_version_date\"]", el => el.value);
        textareaLong = await page.$eval("textarea[name=\"visit_notes\"]", el => el.textContent);
        textLong = await page.$eval("input[name=\"feedback_to\"]", el => el.value);
        numberLong = await page.$eval("input[name=\"informant\"]", el=> el.value);
        checkboxLong = await page.$eval("input[name=\"dual_language_testing_required\"]", el => el.checked);

        const recruitmentTab2 = await page.$("button[title=\"Recruitment\"]");
        await recruitmentTab2.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(3000);

        dropdownRecruit = await page.$eval("#facilitating_program_combo", el => el.value);
        textareaRecruit = await page.$eval("textarea[name=\"comments\"]", el => el.value);
        dateRecruit = await page.$eval("input[name=\"med_record_enrollment_status_send_date\"]", el => el.value);

    }, 60000);
    describe("Contacts", () =>{
        test("textarea", async () =>{
            expect(textareaContacts).toMatch("sample text");
        });
        test("checkbox", async () =>{
            expect(checkboxContacts).toBe(!checkboxOldValContacts);
        });
        test("dropdown", () =>{
            expect(dropdownContacts).toBe("Mr.");
        });
        test("text", () =>{
            expect(textContacts).toBe("newtext@ucsd.edu");
        })
    });
    describe("Demographics", () =>{
        test("dropdown", async () =>{
            expect(dropdownDemographics).toBe("Right Handed");
        });
        test("date", async ()=>{
            expect(dateDemographics).toBe("1678-05-08");
        });
        test("text", async () =>{
            expect(textDemographics).toMatch("sample text");
        });
        test("race", async () =>{
            expect(raceDemographics).toStrictEqual(["American Indian or Alaska Native"]);
        })
    });
    describe("Medical Hx", () =>{
        test("dropdown", async () =>{
            expect(dropdownMedHx).toBe("Unknown");
        });
        test("textarea", async () =>{
            expect(textareaMedHx).toMatch("sample text");
        });
    });
    describe("Registry", () =>{
        test("checkbox", async () =>{
            expect(checkboxReg).toBe(!checkboxOldValReg);
        });
        test("date", async () =>{
            expect(dateReg).toBe("1997-08-10");
        });
        test("textarea", async () =>{
            expect(textareaReg).toMatch("sample text");
        });
        test("text", async () =>{
            expect(textReg).toMatch("sample text");
        });
        test("dropdown", async () =>{
            expect(dropdownReg).toBe("Yes");
        });
    });
    describe("Longitudinal", () =>{
        test("dropdown", async () =>{
            expect(dropdownLong).toBe("Yes");
        });
        test("date", async () =>{
            expect(dateLong).toBe("1997-08-10");
        });
        test("textarea", async () =>{
            expect(textareaLong).toMatch("text sample");
        });
        test("text", async () =>{
            expect(textLong).toMatch("text sample");
        });
        test("number", async () =>{
            expect(numberLong).toMatch("100");
        });
        test("checkbox", async () =>{
            expect(checkboxLong).toBe(!checkboxOldValLong);
        });

    });
    describe("Recruitment", () =>{
        test("dropodown", async () =>{
            expect(dropdownRecruit).toBe("Memory Screening - La Jolla");
        });
        test("textarea", async () =>{
            expect(textareaRecruit).toMatch("sample text");
        });
        test("date", async () =>{
            expect(dateRecruit).toBe("1997-08-10")
        })
    });
});
//Contacts
//fields - dropdown, textarea, checkboxes, email
//Demographics
//fields - date, number, dropdown, text, race
//Medical Hx
//fields - dropdown, textarea
//Cognitive Profile
//fields - none
//Registry
//fields - checkbox, date, textarea, text, dropdown
//Longitudinal
//fields - dropdown, date, text, textarea, checkbox, number
//Procedure
//fields - none
//Protocols Assigned
//fields - none
//Recruitment
//fields - dropdown, date, textarea, date

// Verify that a file is downloaded when the buttons are pressed for each report on the subject page
// Longitudinal - Print A1 Addendum Button
describe("Longitudinal Tab Buttons", () =>{
    let fileAddendum;
    let fileDWS;
    beforeAll(async () =>{
        const downloadPath = "files";
        const client = await page.target().createCDPSession();
        await client.send('Page.setDownloadBehavior', {
            behavior: 'allow',
            downloadPath: downloadPath,
        });
        
        const longTab = await page.$("button[title=\"Longitudinal\"]");
        await longTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        const pdfButtons = await page.$$('button[class="btn btn-padding self-end"]');
        await pdfButtons[0].click(); //Click on print A1 Addendum Button
        const fileAddenName = "Addendum_8352_null.pdf"; // A1 Addendum PDF Name
        const fileAddenPath = path.join(downloadPath, fileAddenName);
        fileAddendum = await fs.readFile(fileAddenPath, "utf-8");

        await pdfButtons[1].click(); //Print DWS Report
        const fileDWSName = "DWS_8352_0.pdf";
        const fileDWSPath = path.join(downloadPath, fileDWSName);
        fileDWS = await fs.readFile(fileDWSPath, "utf-8");

    }, timeout);
    test("Print A1 Addendum", async () =>{
        expect(fileAddendum).toBeDefined();
    }, timeout);
    test("DWS Report", async () =>{
        expect(fileDWS).toBeDefined();
    }, timeout);
});
  
describe("Protocols Assigned Buttons", () =>{
    let fileProtocols;
    beforeAll(async () =>{
        const downloadPath = "files";
        const client = await page.target().createCDPSession();
        await client.send('Page.setDownloadBehavior', {
            behavior: 'allow',
            downloadPath: downloadPath,
        });

        // Protocols Assigned - Old Pending Protocols Assigned
        const tab = await page.$("button[title=\"Protocols\\ Assigned\"]");
        await tab.click(); // Go to Protocols Assigned Tab
        await page.waitForNavigation({ waitUntil: 'load' });
        const fileProtAssigned = "old_pending_protocols_assigned.csv";
        const downloadFilePath = path.join(downloadPath, fileProtAssigned);
        const pdfButtonsProtAssigned = await page.$('#protoAssignHeader > div > div:nth-child(1) > div > a');
        await pdfButtonsProtAssigned.click(); // click on Old Pending Protocols Assigned Button
        fileProtocols = await fs.readFile(downloadFilePath);
    }, timeout);
    test("Old Pending Protocols Assigned", async () =>{
        expect(fileProtocols).toBeDefined();
    }, timeout);
});
describe("Recruitment Buttons", () =>{
    let fileRecruit;
    let fileFax;
    beforeAll(async () =>{
        const downloadPath = "files";

        const client = await page.target().createCDPSession();
        await client.send('Page.setDownloadBehavior', {
            behavior: 'allow',
            downloadPath: downloadPath,
        });
        const tab = await page.$("button[title=\"Recruitment\"]");
        await tab.click(); // Go to Recruitments Tab
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(3000);

        // Recruitment - Participant summary sheet
        const recruitButtons = await page.$$('button[class=\"btn btn-padding self-end\"]');
        console.log(recruitButtons.length);
        await recruitButtons[0].click(); // click on Participant Summary Sheet Button
        const filePartSummSheet = "2024-Template_Fax_Cover_Sheet.docx";
        const filePartSummSheetPath = path.join(downloadPath, filePartSummSheet);
        
        fileRecruit = await fs.readFile(filePartSummSheetPath, "utf-8");

        // Recruitment - Fax Sheet
        await recruitButtons[1].click(); // click on Fax Sheet Button
        const fileFaxSheet = "2024-Template_Fax_Cover_Sheet.docx";
        const fileFaxSheetPath = path.join(downloadPath, fileFaxSheet);

        fileFax = await fs.readFile(fileFaxSheetPath, "utf-8");       
    }, timeout);
    test("Participant Summary Sheet", async () =>{
        expect(fileRecruit).toBeDefined();
    })
    test("Fax Sheet", async () =>{
        expect(fileFax).toBeDefined();
    }, timeout);
});

//Specific Tests

describe("Participant > Registry > \"Exclude from all studies\" checkbox.", () =>{
    let truDateExcluded;
    let alreadyDateExcluded;
    beforeAll(async () =>{
        const tab = await page.$("button[title=\"Registry\"]");
        await tab.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(3000);
        const excludeCheckbox = await page.$("input[name=\"exclude_all_protocols\"]");
        await excludeCheckbox.click();
        await delay(3000);
        truDateExcluded = await page.$eval("input[name=\"exclude_all_date\"]", el => el.value);
        const excludeCheckbox2 = await page.$("input[name=\"exclude_all_protocols\"]");
        await excludeCheckbox2.click();
        await delay(3000);
        await page.type("input[name=\"exclude_all_date\"]", "01011990");
        const excludeCheckbox3 = await page.$("input[name=\"exclude_all_protocols\"]");
        await excludeCheckbox3.click();
        alreadyDateExcluded = await page.$eval("input[name=\"exclude_all_date\"]", el => el.value);
        await delay(3000);
    }, 30000);
    test("When checking to true, will update \"Date Excluded\" to current date if there is no date yet.", async () =>{
        const currDate = new Date();
        const dateString = currDate.toISOString()
        await expect(truDateExcluded).toBe(dateString.substring(0, 10));
    });
    test("If there is already a date for \"Date Excluded\", unchecking and rechecking will NOT update to current date (should only be set once, when the checkbox is initially checked off)", async () =>{
        await expect(alreadyDateExcluded).toBe("1990-01-01");
    });
});
describe("Participant > Protocols Assigned > ADRC # button. Clicking the buttons on the popup should assign a new 'adrc_long_id' to the participant in question in the Protocols > Participants table.",() =>{
    let offsetNum;
    let adrcLongId;
    beforeAll(async () =>{
        const protocolsHeader = await page.$("a[href=\"/protocols\"]");
        await protocolsHeader.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        const searchBar = await page.$("input");
        await searchBar.type("1) df");
        await delay(1000);
        const protparttab = await page.$("button[title=\"Protocol\ Participants\"]");
        await protparttab.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        const table = await page.$("tbody");
        const linkParticipant = await table.$("a");
        await linkParticipant.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        const protassigntab = await page.$("button[title=\"Protocols\ Assigned\"]");
        await protassigntab.click();
        const pageButtons = await page.$$("button[class=\"btn btn-padding self-end\"]");
        await pageButtons[0].click();
        await delay(2000);
        offsetNum = await page.$eval("input[name=\"young_onset\"]", el => el.value);
        const offsetButton = await page.$("#young_onset_adrc_long_id");
        await offsetButton.click();
        const closeButton = await page.$("svg");
        await closeButton.click();

        //After changing ADRC Long #, go back to Protocols > Protocol Participants and see if changes were made
        const protocolsHeader2 = await page.$("a[href=\"/protocols\"]");
        await protocolsHeader2.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(3000);
        const searchBar2 = await page.$("input");
        await searchBar2.type("1) df");
        await page.waitForNavigation({ waitUntil: 'load' });
        const protparttab2 = await page.$("button[title=\"Protocol\ Participants\"]");
        await protparttab2.click();
        await page.waitForNavigation({ waitUntil: 'load' });
        await delay(2000);
        const lastButton = await page.$("button[title=\"last\"]");
        await lastButton.click();
        await delay(3000);
        const table2 = await page.$("tbody");
        const rows = await table2.$$("tr");
        const numRows = rows.length;
        const columns = await rows[numRows-1].$$("td");
        adrcLongId = await columns[3].evaluate(n => n.innerText);
    },30000);
    test("Protocols > Protocol Participants table has new corresponding adrc long id value", async() =>{
        expect(offsetNum).toBe(adrcLongId);
    })
});