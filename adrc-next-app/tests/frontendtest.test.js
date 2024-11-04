const puppeteer = require("puppeteer");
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

    const linksFor4 = await page.$$('a');
    await linksFor4[2].click();
   
    await page.waitForNavigation({ waitUntil: 'load' });
    const searchBar = await page.$("input");
    await searchBar.type("1) 1 BLANK");

    // get "/subject" API call return
    const subjectAPI = await page.waitForResponse(resp => resp.url().includes('/api/subject') && resp.status() === 200); 
    const responseJSON = await subjectAPI.json();
    console.log(responseJSON);
    const responseData = responseJSON.data[0];
    
    await page.waitForNavigation({ waitUntil: 'load' });
    
    //First Name Value
    const inputList = await page.$$('input');
    const firstNameVal = await inputList[0].getProperty("value");
    const firstNameText = await firstNameVal.jsonValue();
    if(firstNameText == responseData.subject_id){
        console.log("Passed Test 4");
    }else{
        console.log("Failed Test 4");
    }

    const lastNameVal = await inputList[2].getProperty("value");
    const lastNameText = await lastNameVal.jsonValue();
    if(lastNameText == "BLANK"){
        console.log("Passed Test 5");
    }else{
        console.log("Failed Test 5");
    }

    const RPDateVal = await inputList[3].getProperty("value");
    const RPDateText = await RPDateVal.jsonValue();
    if(RPDateText == "2024-10-29"){
        console.log("Passed Test 6");
    }else{
        console.log("Failed Test 6");
    }

    const ADRCDateVal = await inputList[4].getProperty("value");
    const ADRCDateText = await ADRCDateVal.jsonValue();
    if(ADRCDateText == "2024-10-29"){
        console.log("Passed Test 7");
    }else{
        console.log("Failed Test 7");
    }

    // Modify a unique type of field (e.g. 1 text field, 1 text area field, 1 date field, etc.) under each tab, refresh the page, and validate that the changed value is kept

    const checkbox = await page.$$('input[type="checkbox"]'); // checkbox field
    
    await checkbox[2].click();

    const textarea = await page.$('textarea'); // textarea field
    await textarea.type("sample text");

    const text = await page.$$('input[type="text"]'); // text field
    await text[6].type("sample text 2");
    

    // Verify that a file is downloaded when the buttons are pressed for each report on the subject page
    // Registry - Print Autopsy Report - greyed out/unclickable
    

    // Longitudinal - Print A1 Addendum
    // go to Longitudinal Tab
    const buttons = await page.$$('button');
    await buttons[7].click();
    await page.waitForNavigation({ waitUntil: 'load' });

    const pdfButtons = await page.$$('button[class="btn btn-padding self-end"]');
    await pdfButtons[0].click(); //Print A1 Addendum
    //await delay(4000);
    // Longitudinal - Print DWS Report
    await pdfButtons[1].click(); //Print DWS Report
    // Protocols Assigned - Old Pending Protocols Assigned
    const tabs = await page.$$('button');
    await tabs[9].click();
    await page.waitForNavigation({ waitUntil: 'load' });
    await delay(4000);
    // Recruitment - Participant summary sheet
    // Recruitment - Fax Sheet


    await browser.close();
  }
  main();