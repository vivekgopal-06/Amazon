import{test} from '@Playwright/test'
test('keyboard',async({page})=>{
 await page.goto("https://www.amazon.in/");
// await page.locator('//input[@id="twotabsearchtextbox"]').fill("iphone 18 pro");

await page.locator('//input[@id="twotabsearchtextbox"]').type("iphone 18 pro");
// await page.waitforTimeout(3000);
await page.locator('//input[@id="nav-search-submit-button"]').click();


})

test('shortcut',async({page})=>{
await page.goto("https://accounts.google.com/");
// await page.locator('//input[@id="identifierId"]').press('Shift');
// await page.locator('//input[@id="identifierId"]').fill("Apple");
// await page.waitForTimeout(3000);
// await page.locator('//input[@id="identifierId"]').release('Shift');

await page.locator('//input[@id="identifierId"]').click();

// await page.keyboard.down('Shift');

await page.locator('//input[@id="identifierId"]').fill('Apple');

// await page.waitForTimeout(3000);

// await page.keyboard.up('Shift');
await page.locator('//input[@id="identifierId"]').press('Control+A');
await page.locator('//input[@id="identifierId"]').press('Backspace');
await page.waitForTimeout(1000);

})