import{test} from '@playwright/test'

// alert
test('okalert', async({page}) => {
await page.goto("https://demoqa.com/alerts");

page.on('dialog', async alert => {
await page.waitForTimeout(3000)
alert.accept();
const msg=alert.message();
console.log(msg);
const type=alert.type();
console.log(type);

})
await page.locator("#alertButton").click();
await page.waitForTimeout(3000);
await page.screenshot({path:'D:/playwright/screenshot/alert.png'});
})

//confirm

test('confirmalert' ,async({page})=>{
await page.goto("https://demoqa.com/alerts");
// await page.waitForTimeout(3000);

page.on('dialog' , async confirm =>{
    await page.waitForTimeout(3000);
    confirm.dismiss();
    const alerttype=confirm.type();
    console.log(alerttype);
    const message=confirm.message();
    console.log(message);
})
await page.locator("#confirmButton").click();
 await page.waitForTimeout(3000);
 await page.screenshot({path:'D:/playwright/screenshot/confirm.png'});
})

//prompt

test('promptalert', async({page})=>{
page.goto("https://demoqa.com/alerts");

page.on('dialog' ,async prompt=> {

prompt.accept('GenAI');
 const type=prompt.type();
 console.log(type);
 const msg=prompt.message();
 console.log(msg);
 

})
await page.locator("#promtButton").click();
await page.waitForTimeout(3000);
await page.screenshot({path:'D:/playwright/screenshot/prompt1.png'});

 
})

//All type of alert in one code

test('allalert' ,async({page})=>{
await page.goto("https://demoqa.com/alerts");
await page.waitForTimeout(3000);

page.on('dialog' , async alertmodels =>{
const type=alertmodels.type();
console.log("which type:" ,type);
const msg=alertmodels.message();
console.log("display wordings:" ,msg);

if(type =='alert')
{
 
 await alertmodels.accept();

}
else if(type =='confirm')
{

await alertmodels.dismiss();

}
else if(type =='prompt')
{

await alertmodels.accept("Playwright course");


}
else{
    await alertmodels.dismiss();
}

})

await page.locator("#alertButton").click();
await page.waitForTimeout(3000);
await page.screenshot({path:'D:/playwright/screen/alert.png'}); 
await page.locator("#confirmButton").click();
await page.waitForTimeout(3000);
await page.screenshot({path:'D:/playwright/screenshot/confirm.png'});
await page.locator("#promtButton").click();
await page.waitForTimeout(3000);
await page.screenshot({path:'D:/playwright/screenshot/prompt.png'});

})

//general alert

test('gen alert',async({page})=>{

    await page.goto("https://www.makemytrip.com/")
    await page.waitForTimeout(6000);
    await page.screenshot({path: 'D:/playwright/screenshot/generalert.png'})

    try{

       await page.locator('//span[@class="commonModal__close"]').click();
     
    }

catch{

     console.log("No general popup is found in the page");
    }
   await page.waitForTimeout(3000);

})