import{test} from '@playwright/test'
test('dropdown', async({page})=> {

    // await page.goto("https://practice.expandtesting.com/dropdown");
    // await page.screenshot({path: 'D:/playwright/screenshot/dropdown.png'});
    
    // // selectByValue
    // await page.locator("#dropdown").selectOption("1");
    // await page.waitForTimeout(3000);
    

    // // selectByLabel
    // await page.locator("#dropdown").selectOption({label:"Option 2"});
    // await page.waitForTimeout(3000);

    // // selectByIndex
    // await page.locator("#dropdown").selectOption({index:1});
    // await page.waitForTimeout(3000);

    // await page.locator("#elementsPerPageSelect").selectOption("10");
    // await page.waitForTimeout(3000);

    // await page.locator("#elementsPerPageSelect").selectOption({label:"20"});
    // await page.waitForTimeout(3000);

    // await page.locator("#elementsPerPageSelect").selectOption({index:2});
    // await page.waitForTimeout(3000);
    
    
    // await page.locator('[id$="try"]').selectOption("AF");
    // await page.waitForTimeout(3000);

    // await page.locator('[id$="try"]').selectOption({label:"American Samoa"});
    // await page.waitForTimeout(3000);

    // await page.locator('[id$="try"]').selectOption({index:10});
    // await page.waitForTimeout(3000);


    // multiple options
    // await page.locator("#cars").selectOption([{label:"saub"}, {label:"Audi"},{index:1},{index:3},'1', '3']);
    await page.goto("https://demoqa.com/select-menu");
    await page.locator("#cars").selectOption(["volvo", "opel"]);
    await page.waitForTimeout(3000);

    await page.goto("https://demoqa.com/select-menu");
    await page.locator("#cars").selectOption({label:"Saab"},{label:"Audi"});
    await page.waitForTimeout(3000);
    
    await page.goto("https://demoqa.com/select-menu");
    await page.locator("#cars").selectOption({index:0},{index:3});
    await page.waitForTimeout(3000);
})
    test('general drop down', async({page})=>{

    await page.goto("https://demoqa.com/select-menu");
    await page.waitForTimeout(30000);
    await page.locator('//span[@id="react-select-2-live-region"]').click();
    await page.waitForTimeout(30000);
    await page.getByText('Group 1, option 1').click();
    await page.waitForTimeout(3000);


    })
    



