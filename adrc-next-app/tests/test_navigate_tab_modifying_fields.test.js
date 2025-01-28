const fs = require('fs').promises;
const { time } = require('console');
const path = require('path');
const puppeteer = require("puppeteer");
const timeout = 15000;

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

        //Demographics
        //fields - date, number, dropdown, text, race
        await page.$eval("button[title=\"Demographics\"]", el => el.click());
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
        const raceLabel = await page.$("label[for=\"demographic_race\"]");
        const raceInput = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div");
        await raceInput.click();
        await delay(2000);
        const removeVal = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div.absolute.left-0.z-10.w-full.border.bg-white.shadow-lg > div > label:nth-child(2) > span");
        await removeVal.click();
        await delay(3000);
        const entryVal = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div.absolute.left-0.z-10.w-full.border.bg-white.shadow-lg > div > label:nth-child(3) > input");
        await entryVal.click();
        await delay(1000);
        await raceLabel.click();

        //Medical Hx
        //fields - dropdown, textarea
        await page.$eval("button[title=\"Medical Hx\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });

        //Symptomatic
        const dropdownfieldMed = await page.$('#ad_symptomatic'); 
        await dropdownfieldMed.select("Unknown");

        const textareaMed = await page.$("textarea[name=\"ms_mci_dx_memo\"]");
        await textareaMed.click({clickCount: 3});
        await textareaMed.type(String.fromCharCode(8));
        await textareaMed.type("sample text");

        //Registry
        //fields - checkbox, date, textarea, text, dropdown
        await page.$eval("button[title=\"Registry\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });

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

        //Longitudinal
        //fields - dropdown, date, text, textarea, checkbox, number
        await page.$eval("button[title=\"Longitudinal\"]", el => el.clicked());
        await page.waitForNavigation({ waitUntil: 'load' });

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

        //Recruitment
        //fields - dropdown, date, textarea, date
        await page.$eval("button[title=\"Recruitment\"]", el => el.click());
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

        await page.$eval("button[title=\"Medical Hx\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });

        dropdownMedHx = await page.$eval('#ad_symptomatic', el => el.value);
        textareaMedHx = await page.$eval("textarea[name=\"ms_mci_dx_memo\"]", el => el.value);

        await page.$eval("button[title=\"Registry\"]", el => el.value);
        await page.waitForNavigation({ waitUntil: 'load' });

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