import{test} from '@playwright/test'
test('uploadownload',async({page})=>{
await page.goto("https://demoqa.com/upload-download");

const[download]=await Promise.all([
page.waitForEvent('download'),
page.locator('//a[@role="button"]').click()
]);

const filename=download.suggestedFilename();
await download.saveAs('downloads/' + filename);
const notdownload=await download.failure();
console.log(notdownload);

})
test('mulitpleupload', async({page})=>{
await page.goto("https://demoqa.com/upload-download");
await page.locator('//input[@id="uploadFile"]')
.setInputFiles[("C:\\Users\\Admin\\Desktop\\gold.jfif",
               "C:\Users\Admin\Downloads\Sign.jpeg",
               "C:\Users\Admin\Downloads\Birth certificate_baby.pdf")];

await page.waitForTimeout(3000);
})

test('upload', async({page})=>{
await page.goto("https://practice-automation.com/file-upload/");
await page.locator('//input[@type="file"]')
.setInputFiles("C:\\Users\\Admin\\Downloads\\community.jpg");
await page.locator('//input[@type="submit"]').click();

await page.waitForTimeout(3000);

})
