import {test} from '@playwright/test'
test('locators', async({page}) => { 

// await page.goto("https://www.saucedemo.com/");
// //#id
// await page.locator('#user-name').fill('error_user');
// await page.waitForTimeout(3000);
// // [ atr="value"]
// await page.locator('#password').fill('secret_sauce');
// await page.waitForTimeout(3000);
// //[atr$="value"] -end with
// await page.locator('[type$="Submit"]').click();
// await page.waitForTimeout(3000);
// await page.screenshot({path:'D:/playwright/screenshot/saucedemo.png'});


//vivek gopal pavithra nirvik
await page.goto("https://www.saucedemo.com/");
 //[atr^="value"]
await page.locator('[placeholder^="Username"]').fill('visual_user');
await page.screenshot({path:'D:/playwright/screenshot/username.png'});
await page.waitForTimeout(3000);
 // //tagname[atr="value"]-tagname
 await page.locator('input[placeholder="Password"]').fill('secret_sauce')
 await page.waitForTimeout(3000);
 // //[atr*="value"] -contains
 await page.locator('[type*="sub"]').click();


})