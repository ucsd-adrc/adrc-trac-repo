const fs = require('fs').promises;
const { time } = require('console');
const path = require('path');
const puppeteer = require("puppeteer");
const timeout = 15000;

beforeAll(async () => {
    await page.goto(URL, {waitUntil: 'networkidle2'}); 
    const signButton = await page.$$("input[class=\"sso-button\"]");
    await signButton[0].click();
    await page.waitForNavigation({ waitUntil: 'networkidle2'});
}, timeout);

describe('Navigate to each page, click on the search dropdown, and check if there are at least 10 options', () => {
    test('Participants', async () => {
        await page.$eval('a[href=\"/subjects\"]', el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        const numItems = await page.$$eval('#subjectSearchList > option', element => element.length);
        expect(numItems).toBeGreaterThanOrEqual(10);
    }, timeout); 
    test('Protocols', async () =>{
        await page.$eval('a[href=\"/protocols\"]', el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        const numItems = await page.$$eval('#protocolSearchList > option', element => element.length);
        expect(numItems).toBeGreaterThanOrEqual(10);
    }, timeout);
    test('Professional Contacts', async () =>{
        await page.$eval('a[href=\"/staff\"]', el => el.click());
        await page.waitForNavigation({ waitUntil: 'load' });
        const numItems= await page.$$eval('#subjectSearchList > option', element => element.length);
        expect(numItems).toBeGreaterThanOrEqual(10);
    }, timeout);
});