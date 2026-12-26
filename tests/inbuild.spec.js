
// import {test} from '@playwright/test'

// test('inbuild', async({browser}) => {
 
//   const context1=await browser.newContext({recordVideo:{dir: 'screenrecord'}});

//   const page1=await context1.newPage();
//   page1.goto("https://www.amazon.in/");
//   await page1.waitForTimeout(3000);

//   const page2=await context1.newPage();
//   page2.goto("https://www.flipkart.com/");
//   await page2.waitForTimeout(3000);

//   const page3=await context1.newPage();
//   page3.goto("https://www.agaram.in/");
//   await page3.waitForTimeout(3000);

//   const context2=await browser.newContext();
//   const redbus=await context2.newPage();
//   await redbus.goto("https://www.redbus.in/")
  
    
//   })

  // import{test} from '@playwright/test'
  // test('login', async({page})=>{
  
  //   await page.goto("https://www.saucedemo.com/");
  //   await page.waitForTimeout(3000);
  //   await page.screenshot({path: 'D:/playwright/screenshot/sau.png'});
  //   await page.getByPlaceholder("Username").fill('visual_user');
  //   await page.waitForTimeout(3000);
  //   await page.locator('#password').fill('secret_sauce');
  //   await page.waitForTimeout(3000);
  //   await page.locator('//input[@type="submit"]').click();
  //   await page.waitForTimeout(3000);
    

  // })
  

    import{test} from '@playwright/test'
    test('locators',async({browser})=>{
    const window1=await browser.newContext({recorVideo:{dir:'screenrecord'}});
    const tab1=await window1.newPage()
    tab1.goto("https://www.saucedemo.com/");
    await tab1.screenshot({path: 'D:/playwright/screenshot/new.png'});
    await tab1.waitForTimeout(3000);
    const tab2=await window1.newPage();
    tab2.goto("https://www.amazon.in/");
    await tab2.waitForTimeout(3000);
  
   const window2=await browser.newContext();
   const flipkart= await window2.newPage();
   flipkart.goto("https://www.flipkart.com/");
   await flipkart.waitForTimeout(3000);
   await flipkart.goto("https://www.redbus.in/");
   const url=flipkart.url();
   console.log(url);
   const titlename=flipkart.title();
   console.log(titlename);
    
  })