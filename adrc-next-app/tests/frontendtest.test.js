const fs = require('fs').promises;
const { Trophy } = require('lucide-react');
const path = require('path');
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

    //get "/subject" API call return
    const subjectAPI = await page.waitForResponse(resp => resp.url().includes('/api/subject') && resp.status() === 200); 
    const responseJSON = await subjectAPI.json();
    //console.log(responseJSON);
    const responseData = responseJSON.data[0];

    //WIP
    // const [subjectAPIResponse] = await Promise.all([
    //     page.waitForResponse(resp => 
    //         resp.url() == "http://localhost:3000/api/autopsy/8"
    //         && 
    //         resp.status() === 200
    //         &&
    //         console.log(resp.url())
    //     ),
    //     await searchBar.type("1) 1 BLANK")
    // ])
    // const responseJSON = await subjectAPIResponse.json();
    // console.log(responseJSON);
    
    await page.waitForNavigation({ waitUntil: 'load' });
    
    //First Name Value
    const inputList = await page.$$('input');
    const firstNameVal = await inputList[0].getProperty("value");
    const firstNameText = await firstNameVal.jsonValue();
    if(firstNameText == "1"){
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
        fs.readFile(filePath, "utf-8");
        console.log("Successfully downloaded A1 Addendum");
    }catch (error){
        console.log("Error - Failed to download A1 Addendum");
    }

    // Longitudinal - Print DWS Report
    await pdfButtons[1].click(); //Print DWS Report
    const fileDWSName = "DWS_8352_0.pdf";
    const fileDWSPath = path.join("/Users/cat/", "Downloads", fileDWSName);
    try{
        fs.readFile(fileDWSPath, "utf-8");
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
        fs.readFile(fileProtAssignedPath, "utf-8");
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
    await delay(4000);
    // Recruitment - Fax Sheet
    await recruitButtons[1].click() // click on Fax Sheet Button

    await delay(8000);
    await browser.close();
  }
  main();