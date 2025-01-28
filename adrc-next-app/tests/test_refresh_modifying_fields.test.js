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

//Modify a unique type of field (e.g. 1 text field, 1 text area field, 1 date field, etc.) under each tab, refresh the page, and validate that the changed value is kept
describe("Modify fields and check if changed value is kept after refreshing the page", () =>{
    describe("Contacts", () => {
        let dropdownVal;
        let checkboxVal;
        let checkboxOldVal;
        let textVal;
        let textareaVal;
        beforeAll(async () =>{
            await page.$eval("button[title=\"Contacts\"]", el => el.click());
            await page.waitForNavigation({ waitUntil: 'load' });

            await page.select("#relationship_with_subject", "Ex-spouse");
            const checkboxfield = await page.$("input[name=\"has_different_mailing_address\"]");
            checkboxOldVal = checkboxfield.checked;
            await checkboxfield.click();
            const textfield = await page.$("input[name=\"email_primary\"]");
            await textfield.click({clickCount: 3});
            await textfield.type(String.fromCharCode(8));
            await textfield.type("sampletext@gmail.com", {delay:100});
            await page.keyboard.press('Enter');
            const textareafield = await page.$("textarea[name=\"comment\"]");
            await textareafield.click({clickCount: 3});
            await textareafield.type(String.fromCharCode(8));
            await textareafield.type("sample text");
            await page.$eval("label", el=> el.click());

            await page.reload();
            await page.waitForNavigation({ waitUntil: 'load' });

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
    describe("Demographics", () =>{
        let dateVal;
        let dropdownVal;
        let textVal;
        let raceVal;
        beforeAll(async () =>{
            await page.$eval("button[title=\"Demographics\"]", el => el.click());
            await page.waitForNavigation({ waitUntil: 'load' });

            await page.$eval("input[name=\"dob\"]", el => el.value = '');
            await page.type("input[name=\"dob\"]", "12122000");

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
            if(removeButtons){
                await removeButtons.forEach(el => el.click());
            }
            const raceLabel = await page.$("label[for=\"demographic_race\"]");
            const raceInput = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div");
            await raceInput.click();
            const entryVal = await page.$("#General\\ Demographics > div:nth-child(6) > div > div > div.absolute.left-0.z-10.w-full.border.bg-white.shadow-lg > div > label:nth-child(2) > span");
            await entryVal.click();
            await raceLabel.click();


            //TODO : Check Race Value since different kind of input

            await page.reload();

            dateVal = await page.$eval("input[name=\"dob\"]", el => el.value);
            dropdownVal = await page.$eval("select[name=\"demographic_sex_at_birth\"]", select => select.value);
            textVal = await page.$eval("input[name=\"subject_occupation\"]", el => el.getAttribute('value'));
            const raceEntries = await page.$eval("#General\\ Demographics > div:nth-child(6) > div > div > div", el => el.textContent);
            raceVal = raceEntries.split("×").filter(i => i);
        }, timeout);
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
        });
    });
    describe("Medical Hx", () => {
        let dropdownVal;
        let textareaVal;
        beforeAll(async () =>{
            await page.$eval("button[title=\"Medical\\ Hx\"]", el => el.click());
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

            await page.reload();
            await page.waitForNavigation({ waitUntil: 'load' });

            dropdownVal = await page.$eval("#ms_psychiatric_dx", select => select.value);
            textareaVal = await page.$eval("textarea[name=\"ad_disease_modifying_memo\"]", el => el.textContent);
        }, timeout);
        test("dropdown field", async () =>{
            await expect(dropdownVal).toBe("Yes, within past year");
        }, timeout);
        test("textarea field", async () =>{
            await expect(textareaVal).toMatch("sample text");
        }, timeout);
    });
    describe("Registry", () =>{
        let textVal;
        let textareaVal;
        let dateVal;
        let dropdownVal;
        let checkboxVal;
        beforeAll(async () =>{
            await page.$eval("button[title=\"Registry\"]", el => el.click());
            await page.waitForNavigation({ waitUntil: 'load' });

            const textfield = await page.$("input[name=\"naccid\"]");
            await textfield.click({clickCount: 3});
            await textfield.type(String.fromCharCode(8));
            await textfield.type("sample text", {delay: 100});

            const textareafield = await page.$("textarea[name=\"demographic_procedure_agree_consent_lumbar_puncture_note\"]");
            await textareafield.click({clickCount: 3});
            await textareafield.type(String.fromCharCode(8));
            await textareafield.type("sample text");
            const datefield = await page.$("input[name=\"surrogate_date\"]");
            await datefield.type("12142000");
            const dropdownfield = await page.$("#subject_referred_status_combo");
            await dropdownfield.select("POST-CONSENT-PI DROPPED");

            const checkboxfield = await page.$("input[name=\"is_notransportation\"]"); // No Transportation field
            await checkboxfield.click();

            await page.reload();
            
            textVal = await page.$eval("input[name=\"naccid\"]", el => el.value);
            textareaVal = await page.$eval("textarea[name=\"demographic_procedure_agree_consent_lumbar_puncture_note\"]", el => el.textContent);
            dateVal = await page.$eval("input[name=\"surrogate_date\"]", el => el.value);
            dropdownVal = await page.$eval("#subject_referred_status_combo", select => select.value);
            checkboxVal = await page.$eval('input[name=\"is_notransportation\"]', checkbox => checkbox.checked);
        }, timeout);
        test("text field", async () =>{
            expect(textVal).toMatch("sample text");
        }, timeout);
        test("textarea field", async () =>{
            expect(textareaVal).toMatch("sample text");
        }, timeout);
        test("date field", async () =>{
            expect(dateVal).toBe("2000-12-14");
        }, timeout);
        test("dropdown field", async () =>{
            expect(dropdownVal).toBe("POST-CONSENT-PI DROPPED");
        }, timeout);
        test("checkbox field", async () =>{
            expect(checkboxVal).toBe(false);
        })
    });
    describe("Longitudinal", () => {
        let dropdownVal;
        let textareaVal;
        let dateVal;
        let numberVal;
        let textVal;
        let checkboxVal;
        beforeAll(async () =>{
            await page.$eval("button[title=\"Longitudinal\"]", el => el.click());
            await page.waitForNavigation({ waitUntil: 'load' });

            const dropdownfield = await page.$("#wants_diagnosis");
            await dropdownfield.select("Unknown");

            const textareafield = await page.$("textarea[name=\"visit_notes\"]");
            await textareafield.click({clickCount: 3});
            await textareafield.type(String.fromCharCode(8));
            await textareafield.type("sample text");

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

            await page.reload();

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
    describe("Recruitment", () => {
        let dropdownVal;
        let textareaVal;
        let dateVal;
        beforeAll(async () =>{
            await page.$eval("button[title=\"Recruitment\"]", el => el.click());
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

            await page.reload();
            await page.waitForNavigation({ waitUntil: 'load' });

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
});
