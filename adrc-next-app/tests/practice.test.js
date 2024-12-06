const fs = require('fs').promises;
const path = require('path');
const puppeteer = require("puppeteer");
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
    
    const textfield = await page.$("input[name=\"naccid\"]");
    //console.log(textfield);
    //await textfield.click();
    await textfield.type("sample text");
    await page.keyboard.press('Enter');
    await page.reload();
    await delay(5000);
    const textVal = await page.$eval("input[name=\"naccid\"]", (input) => {
        return input.getAttribute("value");
    });
    console.log(textVal);
    await browser.close();
};
main();