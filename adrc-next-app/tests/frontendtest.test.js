import puppeteer from 'puppeteer';
async function main() {
    // Go to website on dev server
    const browser = await puppeteer.launch({headless: false, defaultViewport: { width: 1280, height: 800 }});
    const page = await browser.newPage();
    await page.goto('http://localhost:3000/');
   
    // Navigate to the participants page and click on the search dropdown. Check that there are at least 10 options
    await page.waitForNavigation();
    const participantsLink = await page.$$('a');
    await page.click('li');
    const [link] = await page.$x("//a[contains(text(), 'Participants')]");
    if (link) {
        await link.click();
    }
    await new Promise(resolve => setTimeout(resolve, 1000)); 
    // await page.waitForSelector('a[href="localhost:3000/subjects"]:visible');
    // await page.click('a[href="localhost:3000/subjects"]');
    // const newEl = await page.$('a[href="/subjects"]');
    // if (newEl){
    //     await newEl.click();
    // } else{
    //     console.log("Element not found");
    // }
    await new Promise(resolve => setTimeout(resolve, 1000)); 
    await page.screenshot({
        path: 'screenshot.jpg',
    });

    await browser.close();
  }
  main();