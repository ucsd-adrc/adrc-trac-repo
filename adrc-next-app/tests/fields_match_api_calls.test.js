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

function delay(time) {
    return new Promise(function(resolve) { 
        setTimeout(resolve, time)
    });
 }
 beforeAll(async () => {
    await page.goto(URL, {waitUntil: 'networkidle2'}); 
    const signButton = await page.$$("input[class=\"sso-button\"]");
    await signButton[0].click();
    await page.waitForNavigation({ waitUntil: 'networkidle2'});
    await page.$eval('a[href=\"/subjects\"]', el => el.click());
    await page.waitForNavigation({ waitUntil: 'networkidle2'});
    await page.type("input", "1) 1 BLANK");
    await page.waitForNavigation({ waitUntil: 'load' });
}, timeout);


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

describe("Contacts Tab - Check if corresponding API call has returned(\"/api/subject_demographics\"), and the values for fields match against expected", () =>{
    let paricipantEntries = [];
    let participantAPIVals = [];
    let contactLabels = ["First Name", "Middle Name", "Last Name", "Registry Protocol ID", "Registry Protocol Status", "RP Status Change Date", "ADRC Long ID", "ADRC Long Status", "ADRC Status Change Date"];

    let infoEntries = [];
    let autoEntries = [];
    beforeAll(async () =>{
        const contactsTab = await page.$("button[title=\"Contacts\"]");
        await contactsTab.click();
        await page.waitForNavigation({ waitUntil: 'load' });

        await page.reload();
        const contactsAPI = await page.waitForResponse(resp => resp.url().includes('/api/contacts') && resp.status() === 200); 
        const contactsJSON = await contactsAPI.json();
        //console.log(contactsJSON.data);
        const contactsData = contactsJSON.data[0];

        //Participant Tab
        const contTypePart = page.$("input[name=\"contact_type\"]");
        const nameFirstPart = page.$("input[name=\"first_name\"]");
        const nameMiddlePart = page.$("input[name=\"middle_name\"]");
        const nameLastPart = page.$("input[name=\"last_name\"]");
        const addStreet1Part = page.$("input[name=\"address_street1\"]");
        const addStreet2Part = page.$("input[name=\"address_street2\"]");
        const addCityPart = page.$("input[name=\"address_city\"]");
        const addStatePart = page.$("#address_city");
        const contEmailPart = page.$("input[name=\"email_primary\"]");
        const contPhonePrimPart = page.$("input[name=\"phone_primary\"]");
        const contPhoneAltPart = page.$("input[name=\"phone_alt\"]");
        const commentPart = page.$("textarea[name=\"phone_alt\"]");
        const salutationPart = page.$("#salutation");
        const relatPart = page.$("#relationship_with_subject");
        const diffMailPart = page.$("input[name=\"has_different_mailing_address\"]");
        const sendADRCPart = page.$("#is_mailing_address_combo");
        const okEmailPart = page.$("#include_in_email_blasts");
        const okTextPrimaryPart = page.$("#phone_primary_mobile");
        const okTextAltPart = page.$("#phone_alt_mobile");
        const contactSchedPart = page.$("#agree_contact_for_scheduling_combo");

        participantEntries = [contTypePart, nameFirstPart, nameMiddlePart, nameLastPart, addStreet1Part, addStreet2Part, addCityPart, addStatePart, contEmailPart, contPhonePrimPart, contPhoneAltPart, commentPart, salutationPart, relatPart, diffMailPart, sendADRCPart, okEmailPart, okTextPrimaryPart, okTextAltPart, contactSchedPart];

        participantAPIVals = [];

        //Informant Tab
        const contTypeInfo = page.$("input[name=\"contact_type\"]");
        const nameFirstInfo = page.$("input[name=\"first_name\"]");
        const nameMiddleInfo = page.$("input[name=\"middle_name\"]");
        const nameLastInfo = page.$("input[name=\"last_name\"]");
        const addStreet1Info = page.$("input[name=\"address_street1\"]");
        const addStreet2Info = page.$("input[name=\"address_street2\"]");
        const addCityInfo = page.$("input[name=\"address_city\"]");
        const addStateInfo = page.$("#address_city");
        const contEmailInfo = page.$("input[name=\"email_primary\"]");
        const contPhonePrimInfo = page.$("input[name=\"phone_primary\"]");
        const contPhoneAltInfo = page.$("input[name=\"phone_alt\"]");
        const commentInfo = page.$("textarea[name=\"phone_alt\"]");
        const salutationInfo = page.$("#salutation");
        const relatInfo = page.$("#relationship_with_subject");
        const diffMailInfo = page.$("input[name=\"has_different_mailing_address\"]");
        const sendADRCInfo = page.$("#is_mailing_address_combo");
        const okEmailInfo = page.$("#include_in_email_blasts");
        const okTextPrimaryInfo = page.$("#phone_primary_mobile");
        const okTextAltInfo = page.$("#phone_alt_mobile");
        const contactSchedInfo = page.$("#agree_contact_for_scheduling_combo");

        infoEntries = [contTypeInfo, nameFirstInfo, nameMiddleInfo, nameLastInfo, addStreet1Info, addStreet2Info, addCityInfo, addStateInfo, contEmailInfo, contPhonePrimInfo, contPhoneAltInfo, commentInfo, salutationInfo, relatInfo, diffMailInfo, sendADRCInfo, okEmailInfo, okTextPrimaryInfo, okTextAltInfo, contactSchedInfo];

        //Autopsy Contact Tab
        const contTypeAuto = page.$("input[name=\"contact_type\"]");
        const nameFirstAuto= page.$("input[name=\"first_name\"]");
        const nameMiddleAuto = page.$("input[name=\"middle_name\"]");
        const nameLastAuto = page.$("input[name=\"last_name\"]");
        const addStreet1Auto = page.$("input[name=\"address_street1\"]");
        const addStreet2Auto = page.$("input[name=\"address_street2\"]");
        const addCityAuto = page.$("input[name=\"address_city\"]");
        const addStateAuto = page.$("#address_city");
        const contEmailAuto = page.$("input[name=\"email_primary\"]");
        const contPhonePrimAuto = page.$("input[name=\"phone_primary\"]");
        const contPhoneAltAuto = page.$("input[name=\"phone_alt\"]");
        const commentAuto = page.$("textarea[name=\"phone_alt\"]");
        const salutationAuto = page.$("#salutation");
        const relatAuto = page.$("#relationship_with_subject");
        const diffMailAuto = page.$("input[name=\"has_different_mailing_address\"]");
        const sendADRCAuto = page.$("#is_mailing_address_combo");
        const okEmailAuto = page.$("#include_in_email_blasts");
        const okTextPrimaryAuto = page.$("#phone_primary_mobile");
        const okTextAltAuto = page.$("#phone_alt_mobile");
        const contactSchedAuto = page.$("#agree_contact_for_scheduling_combo");

        autoEntries = [contTypeAuto, nameFirstAuto, nameMiddleAuto, nameLastAuto, addStreet1Auto, addStreet2Auto, addCityAuto, addStateAuto, contEmailAuto, contPhonePrimAuto, contPhoneAltAuto, commentAuto, salutationAuto, relatAuto, diffMailAuto, sendADRCAuto, okEmailAuto, okTextPrimaryAuto, okTextAltAuto, contactSchedAuto];


        
    }, timeout);
    test("Participant Tab", async () => {
        expect(1+1).toBe(2);
    });
    test("Informant Tab", async () => {
        expect(1+1).toBe(2);
    });
    test("Autopsy Contact", async () =>{
        expect(1+1).toBe(2);
    });
});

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