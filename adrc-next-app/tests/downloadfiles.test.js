const fs = require('fs').promises;
const { time } = require('console');
const path = require('path');
const puppeteer = require("puppeteer");
const timeout = 15000;
const downloadPath = "tests/downloads";

/*
* Checks if a file can be downloaded from clicking a button. Deletes file after downloading.
* 
* @param button - downloads a file when clicked
* @param fileName - name of the file produced
* @returns file data if file successfully downloads, otherwise outputs an error
*/
async function downloadFile(button, fileName){
    const filePath = path.join(downloadPath, fileName);
    await button.click(); 
    await page.waitForNetworkIdle();
    const file = await fs.readFile(filePath, "utf-8", (err, data) =>{
        if (err) {
            console.log(err);
            return;
        }
        return data;
    });
    //Remove downloaded file after checking it exists
    if(file){
        await fs.unlink(filePath);
    }
    return file;
}

 beforeAll(async () => {
    //Log into website
    await page.goto(URL, {waitUntil: 'networkidle2'}); 
    const signButton = await page.$$("input[class=\"sso-button\"]");
    await signButton[0].click();
    await page.waitForNavigation({ waitUntil: 'networkidle2'});
    const headerLinks = await page.$$('a');

    //Go To Pariticpants Page
    await headerLinks[2].click();
    await page.waitForNavigation({ waitUntil: 'networkidle2'});
    const searchBar = await page.$("input");
    await searchBar.type("1) 1 BLANK");
    await page.waitForNavigation({ waitUntil: 'load' });
}, timeout);

describe("Longitudinal Tab Buttons", () =>{
    let pdfButtons;
    beforeEach(async () =>{
        const client = await page.target().createCDPSession();
        await client.send('Page.setDownloadBehavior', {
            behavior: 'allow',
            downloadPath: downloadPath,
        });
        //Go to Longitudinal Tab
        await page.$eval("button[title=\"Longitudinal\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        pdfButtons = await page.$$('button[class="btn btn-padding self-end"]');
    }, timeout);
    test("Print A1 Addendum", async () =>{
        const fileAddendum = await downloadFile(pdfButtons[0], "Addendum_8352_null.pdf");
        expect(fileAddendum).toBeDefined();
    }, timeout);
    test("DWS Report", async () =>{
        const fileDWS = await downloadFile(pdfButtons[1], "DWS_8352_0.pdf");
        expect(fileDWS).toBeDefined();
    }, timeout);
});
  
describe("Protocols Assigned Buttons", () =>{
    let downloadButton;
    beforeEach(async () =>{
        const client = await page.target().createCDPSession();
        await client.send('Page.setDownloadBehavior', {
            behavior: 'allow',
            downloadPath: downloadPath,
        });

        // Go to Protocols Assigned Tab
        await page.$eval("button[title=\"Protocols\\ Assigned\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        downloadButton = await page.$('#protoAssignHeader > div > div:nth-child(1) > div > a');
    }, timeout);
    test("Old Pending Protocols Assigned", async () =>{
        const fileProtocols = await downloadFile(downloadButton, "old_pending_protocols_assigned.csv");
        expect(fileProtocols).toBeDefined();
    }, timeout);
});
describe("Recruitment Buttons", () =>{
    let downloadButtons;
    beforeEach(async () =>{
        const client = await page.target().createCDPSession();
        await client.send('Page.setDownloadBehavior', {
            behavior: 'allow',
            downloadPath: downloadPath,
        });
        // Go to Recruitments Tab
        await page.$eval("button[title=\"Recruitment\"]", el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        downloadButtons = await page.$$('button[class=\"btn btn-padding self-end\"]');
    }, timeout);
    test("Participant Summary Sheet", async () =>{
        const fileRecruit = await downloadFile(downloadButtons[0], "rpt_8352_8.pdf");
        expect(fileRecruit).toBeDefined();
    })
    test("Fax Sheet", async () =>{
        const fileFax = await downloadFile(downloadButtons[1], "2024-Template_Fax_Cover_Sheet.docx");
        expect(fileFax).toBeDefined();
    }, timeout);
});