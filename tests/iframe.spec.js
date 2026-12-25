import {test} from '@playwright/test'


test('frame' ,async({page})=>{

await page.goto("https://www.tutorialspoint.com/selenium/practice/frames.php");
await page.frameLocator('//iframe[@src="new-tab-sample.php" and @height="150px"]')
           .locator('//a[@class="external-link"]')
           .click();

await page.screenshot({path:'D:/playwright/screenshot/iframe.png'})
await page.waitForTimeout(6000);

})

test('iframe',async({page})=>{

await page.goto("https://app.thetestingacademy.com/playwright/frames/nested-iframes");
await page.frameLocator('//iframe[@id="pact1"]')
          .frameLocator('//iframe[@id="pact2"]')
          .frameLocator('//iframe[@id="pact3"]')
          .locator('//input[@id="glaf"]').fill('Play and GenAI');
await page.waitForTimeout(3000);

})

test('nested frame', async({page})=>{
await page.goto("https://app.thetestingacademy.com/playwright/frames/nested-iframes")
const frame1=await page.frameLocator('//iframe[@id="pact1"]');
const frame2=await frame1.frameLocator('//iframe[@id="pact2"]');
const frame3=await frame2.frameLocator('//iframe[@id="pact3"]');
await frame2.locator('//input[@id="jex"]').fill('new course');
await page.waitForTimeout(3000);
await frame3.locator('//input[@id="glaf"]').fill('Play and GenAI');
await page.waitForTimeout(3000);
await page.screenshot({path:'D:/playwright/screenshot/iframe.png'})

})

test('demoframe' , async({page})=>{

await page.goto("https://www.dezlearn.com/nested-iframes-example/");
await page.waitForTimeout(3000);

const frame1=await page.frameLocator('//iframe[@id="parent_iframe"]');
frame1.locator('//button[@id="u_5_5"]').click();
await page.waitForTimeout(3000);

const frame2=await frame1.frameLocator('//iframe[@id="iframe1"]');
frame2.locator('//button[@id="u_5_6"]').click();
await page.waitForTimeout(3000);
await page.screenshot({path:'D:/playwright/screenshot/demo.png'});

const title=await page.title();
console.log(title);
const url=await page.url();
console.log(url);

})
