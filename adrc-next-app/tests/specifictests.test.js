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
        //Go to Pariticpants Page > Registry
        await page.$eval('a[href=\"/subjects\"]', el => el.click());
        await page.waitForNavigation({ waitUntil: 'networkidle2'});
        await page.type("input", "1) 1 BLANK");
        await page.waitForNavigation({ waitUntil: 'load' });
        await page.$eval("button[title=\"Registry\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });

        //Evaluating Date Excluded after Exclude from All Studies is checked
        await page.$eval("input[name=\"exclude_all_protocols\"]", el => el.click());
        //Wait for date to finish reloading
        await delay(500);
        truDateExcluded = await page.$eval("input[name=\"exclude_all_date\"]", el => el.value);

        //Evaluate if Date Exclude changes when date is manually set
        await page.$eval("input[name=\"exclude_all_protocols\"]", el => el.click());
        await page.type("input[name=\"exclude_all_date\"]", "01011990");
        await page.$eval("input[name=\"exclude_all_protocols\"]", el => el.click());
        await delay(1000);
        await page.$eval("input[name=\"exclude_all_protocols\"]", el => el.click());
        alreadyDateExcluded = await page.$eval("input[name=\"exclude_all_date\"]", el => el.value);
    }, timeout);
    test("When checking to true, will update \"Date Excluded\" to current date if there is no date yet.", async () =>{
        const currDate = new Date();
        const dateString = currDate.toISOString();
        await expect(truDateExcluded).toBe(dateString.substring(0, 10));
    });
    test("If there is already a date for \"Date Excluded\", unchecking and rechecking will NOT update to current date", async () =>{
        await expect(alreadyDateExcluded).toBe("1990-01-01");
    });
});
describe("Participant > Protocols Assigned > ADRC # button. Clicking the buttons on the popup should assign a new 'adrc_long_id' to the participant in question in the Protocols > Participants table.",() =>{
    let offsetNum;
    let adrcLongId;
    beforeAll(async () =>{
        //Go to Protocols > Protocols Participants
        await page.$eval("a[href=\"/protocols\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        const searchBar = await page.$("input");
        await searchBar.type("1) df");
        await page.waitForNavigation({ waitUntil: 'load' });
        await page.$eval("button[title=\"Protocol\ Participants\"]", el => el.click());

        //Go to Protocols Assigned for specific table entry and increase Young Onset value by 1
        const table = await page.$("tbody");
        await table.waitForSelector("a");
        const linkParticipant = await table.$("a");
        await linkParticipant.click();
        await page.waitForSelector("button[title=\"Protocols\ Assigned\"]");
        await page.$eval("button[title=\"Protocols\ Assigned\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        await page.$$eval("button[class=\"btn btn-padding self-end\"]", el => el[0].click());
        offsetNum = await page.$eval("input[name=\"young_onset\"]", el => el.value);
        await page.$eval("#young_onset_adrc_long_id", el => el.click());
        const svg = await page.$("svg");
        await svg.click();

        //Check if ADRC Long # in Protocols > Protocol Participants was updated
        await page.$eval("a[href=\"/protocols\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        const searchBar2 = await page.$("input");
        await searchBar2.type("1) df");
        await page.waitForNavigation({ waitUntil: 'load' });
        await page.$eval("button[title=\"Protocol\ Participants\"]", el => el.click());
        await page.waitForSelector("button[title=\"last\"]");
        //await page.waitForNavigation({ waitUntil: 'load' });
        await page.$eval("button[title=\"last\"]", el => el.click());
        await page.waitForSelector("tbody");
        const table2 = await page.$("tbody");
        //await page.waitForNavigation({ waitUntil: 'load' });
        //await table2.waitForSelector("tr");
        const rows = await table2.$$("tr");
        const numRows = rows.length;
        console.log(numRows);
        //await delay(3000);
        //await rows[numRows-1].waitForSelector("td");
        const columns = await rows[numRows-1].$$("td");
        adrcLongId = await columns[3].evaluate(n => n.innerText);
    },timeout*2);
    test("Protocols > Protocol Participants table has new corresponding adrc long id value", async() =>{
        expect(offsetNum).toBe(adrcLongId);
    });
});