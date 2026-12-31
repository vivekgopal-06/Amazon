import{test, expect} from '@playwright/test'
test('assertion' , async({page})=>{
await page.goto("https://www.saucedemo.com/");
await expect(page.locator('//input[@id="login-button"]')).toBeVisible();
await expect(page.locator("//div[text()='Swag Labs']")).toHaveText('Swag Labs');
await expect(page.locator("//div[text()='Swag Labs']")).toContainText('Labs');
await expect(page.locator('//input[@id="login-button"]')).toBeEnabled();
// await expect(page.locator('//input[@id="login-button"]')).toBeDisabled();
await expect(page).toHaveURL('https://www.saucedemo.com/');
await expect(page).toHaveTitle('Swag Labs');
console.log("assertion completed");
})