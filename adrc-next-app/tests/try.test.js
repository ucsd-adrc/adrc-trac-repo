//Delete later
const timeout = 15000; 
beforeAll(async () => {await page.goto(URL, {waitUntil: 'domcontentloaded'}); 
}); 
describe('Test page title and header', () => {test('page title', async () => {const title = await page.title(); expect(title).toBe("ADRC DBS"); 
}, timeout); 
test('Header', async () => { 
const headerOne = await page.$("body > nav > ol > li:nth-child(1) > a"); 
const header = await page.evaluate(headerOne => headerOne.innerHTML, headerOne); expect(header).toBe("Home"); 
}, timeout); 
});