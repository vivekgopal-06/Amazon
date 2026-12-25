import{test} from '@playwright/test'
test('title' , async({page}) =>{
    await page.goto("https://www.flipkart.com/");
    await page.waitForTimeout(3000);
    await page.goto("https://www.agaram.in");
    await page.waitForTimeout(3000);
    await page.goto("https://www.redbus.in/");
    await page.waitForTimeout(3000);
    await page.reload();
    await page.goBack();
    await page.goBack();
    // await page.goForward();

 await page.goto("https://www.amazon.in/");
await page.waitForTimeout(3000);
let weburl=await page.url();
console.log(weburl);
const webtitle=await page.title();
console.log(webtitle);

})

test('all features', async({browser})=>{

    //inbuild features and screenrecord
const newtab1=await browser.newContext({recordVideo:{dir:'screenrecord'}});
const amazon=await newtab1.newPage()
await amazon.goto("www.amazon.com");
await page.waitForTimeout(3000);

const newtab2=await browser.newContext();
const flipkart=await newtab2.newPage();

//screenshot
await page.screenshot({path:'/copy the path'})

//dropdown

//value (select tag)
await page.locator('').selectByoption('1');

//text
await page.locator('').selectByoption({label:'red'});

//index
await page.locator('').selectByoption({index:1});

//mulitple dropdown (select tag)
await page.locator('').selectByoption({label:'red'},{label:"yellow"}, {index:1}, {index:3} ,'1', '3');

//general drop down (tag:div,span,href)
await page.getByText('fill in display drop dwon').click();

//upload and download

//download

const[download]=page.Promiseall([
await page.waitForEvent('download'),
await page.locaotr('').click(),
await page.waitForTimeout(3000)
]);

const filename=download.suggestionFilename()
await download.saveAs('download/' + filename);
const notdownload=await download.failure()
console.log(notdownload);

//single upload 
await page.locator('').settInputFiles("C:/path");

//multiple upload
await page.locator('').setFilename[("C:/path"), ("c:/path"), ("c:/path")];

//mouse actions
//click or left click
await page.locaotr('').click({button:'left'}); //click();

//right click
await page.locator('').click({button:'right'});

//double click
await page.locator('').dblclick();


//keyboard action
await page.locator('').down('shift')
await page.locator('').fill('A');
await page.locator('').up('Shift')

//another model
const type=await page.locator('');
await type.keyboard.down('Shift');
await type.keyboard.fill('A');
await type.keyboard.up('Shift');

//keyboarmethod
await page.locator('').press('Enter');
await page.locator('').press('Control+A');
await page.locator('').press('Control+X');
await page.locator('').press('Backspace');

//scroll up and down
await page.goto("amazon");
//scroll down
await page.wheel.mouse(0,500);
//scroll up
await page.wheel.mouse(0,-500)

//drad and drop
const drag=await page.locator('');
const drop=await page.locator('');
await drag.dragTo(drop);

//popup
page.on('dialog', async allalert =>{
const type=await allalert.type()
console.log(type);
const msg=await allalert.message()
console.log(msg);
allalert.accept();
allalert.dismiss();
})
//simple
await page.locator('').click();

//confirm alert
await page.locator('').click();

//prompt alert
await page.locator('').click();

//all combibned

page.on('dialoge', async all=>{
const type=await all.type();
console.log(type);
const msg=await all.message();
console.log(msg);


if(type==='simple'){

    all.accept();
}

else if(type==='confirm'){

    all.accept();
}
else if(type==='prompt'){

    all.accept();
}
else{

    console.log('no pop found in the page');
}
})
await page.locator('').clkick()


//iframe
await page.goto("amazon");
const iframe=await page.frameLocaotr('').click()
const child=await page.iframe.locator('');
const grand=await page.child.locator('');

await child.locator('').fill('');

//parent and child frame
const frame1=await page.frame.locator('');
await frame1.locator('').click();

const frame2=await frame1.frameLocator('');
await frame2.locator('').click();


//assertion
// import{test,expect} from '@playwright/test'
//  test{'assertion', async({page})=>{

    await expect(page.locator('')).toBeVisible();
    await expect(page.locator('')).toHaveText('Swag Lab');
    await expect(page.locator('')).toContainText('Lab');
    await expect(page.locator('')).toBeEnabled();
    await expect(page.locator('')).toBeDisabled();


    //webtable

    const table=await page.locator("//input[@class='button tbody tr:nth-child(2)']");

    //innertext(as it is print in webTable)
    const row=await table.innerText();
    console.log(row);

    //allInnerText([arrya format and \ in between text])
    const row2=await table.allInnerText();
    console.log(row2)

    //textcontext(2nd row combined into one all web table data)
   const row3=await table.textcontext();
   console.log(row3)

   
    //allTextcontext(2nd row []array format in between two elements comma will come)
   const row4=await table.allTextcontexts();
   console.log(row4)

   //count(tabel row count)
   const count=await page.locaotr("//input[@class='button tbody tr']").count();
   console.log(count)
 
   for(let i=0; i<count; i++){
   const alltable=await page.locator("//input[@class='button tbody tr']").nth(i).innerText();
   console.log(alltable);
   }
})



