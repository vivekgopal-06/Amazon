import{test} from '@playwright/test'
test('mouse', async({page})=>{

    // mouse action
await page.goto("https://demoqa.com/buttons");
await page.waitForTimeout(3000);

// left click
// await page.locator('//button[@id="ny2ey"]').click({button:'left'});
// await page.waitForTimeout(3000);

//right click
await page.locator('//button[@id="rightClickBtn"]').click({button:'right'});
await page.waitForTimeout(3000);

//double click
await page.locator('//button[@id="doubleClickBtn"]').dblclick();
await page.waitForTimeout(3000);

})

// scroll up and scroll down
// scroll up and scroll down
test('scroll up',async({page})=>{

await page.goto("https://www.amazon.in/");
await page.waitForTimeout(3000);
await page.mouse.wheel(0,500);
await page.waitForTimeout(3000);
await page.mouse.wheel(0,-500);
await page.waitForTimeout(3000);

})

//drag and drop

test('drag and drop', async({page})=>{

await page.goto("https://demoqa.com/dragabble");
await page.locator('//button[@id="draggableExample-tab-axisRestriction"]').click();
await page.waitForTimeout(3000);
const from=page.locator('//div[@id="restrictedX"]');
const to=page.locator('//div[@id="restrictedY"]');
await from.dragTo(to);

})