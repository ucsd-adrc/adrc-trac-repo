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
    //Log into website
    await page.goto(URL, {waitUntil: 'networkidle2'}); 
    const signButton = await page.$$("input[class=\"sso-button\"]");
    await signButton[0].click();
    await page.waitForNavigation({ waitUntil: 'networkidle2'});
}, timeout);

describe("Participant > Registry > \"Exclude from all studies\" checkbox.", () =>{
    let truDateExcluded;
    let alreadyDateExcluded;
    beforeAll(async () =>{
        //Go To Pariticpants Page
        const headerLinks = await page.$$('a');
        await headerLinks[2].click();
        await page.waitForNavigation({ waitUntil: 'networkidle2'});

        //Search for entry
        await page.type("input", "1) 1 BLANK");
        await page.waitForNavigation({ waitUntil: 'load' });
        await page.$eval("button[title=\"Registry\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });

        await page.$eval("input[name=\"exclude_all_protocols\"]", el => el.click());
        truDateExcluded = await page.$eval("input[name=\"exclude_all_date\"]", el => el.value);

        await page.$("input[name=\"exclude_all_protocols\"]", el => el.click());
        await page.type("input[name=\"exclude_all_date\"]", "01011990");
        await page.$("input[name=\"exclude_all_protocols\"]", el => el.click());
        await page.$("input[name=\"exclude_all_protocols\"]", el => el.click());
        alreadyDateExcluded = await page.$eval("input[name=\"exclude_all_date\"]", el => el.value);
    }, timeout);
    test("When checking to true, will update \"Date Excluded\" to current date if there is no date yet.", async () =>{
        const currDate = new Date();
        const dateString = currDate.toISOString();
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