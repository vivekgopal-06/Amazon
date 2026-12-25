import{test} from'@playwright/test'
test('windowhandling', async({browser})=>{
const context=await browser.newContext({recordVideo:{dir:'screenrecord'}});
const newtab=await context.newPage();
const newpage=context.waitForEvent('page')

await newtab.goto("https://www.amazon.in/");
await newtab.locator('//input[@id="twotabsearchtextbox"]').fill("iphone 18 pro");
await newtab.locator('//input[@id="nav-search-submit-button"]').click();
await newtab.locator("//span[text()='iPhone 18 Pro Max (256 GB) - Burgundy']").click();
await newtab.waitForTimeout(3000);
await newtab.screenshot({path:'D:/playwright/screenshot/window.png'});

const subtab=await newpage;
await subtab.locator('//input[@aria-labelledby="color_name_1-announce" and @aria-posinset="1"]').click();
await subtab.locator('//input[@aria-labelledby="size_name_2-announce" and @aria-setsize="4"]').click();
await subtab.locator('//input[@id="buy-now-button"]').click();
await subtab.waitForTimeout(3000);





})