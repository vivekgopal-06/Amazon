import{test} from'@playwright/test'
test('webTable',async({page})=>{
await page.goto("https://demoqa.com/webtables");
const table=page.locator('.table-bordered tbody tr:nth-child(2)');
//innertext

const innertext=await table.innerText();
console.log(innertext);

//allinnertext
const allinnertext=await table.allInnerTexts();
console.log(allinnertext);

//textcontent
const textcontent=await table.textContent();
console.log(textcontent);

//alltextcontent
const alltextcontent=await table.allTextContents()
console.log(alltextcontent);

//count
const tableRow=await page.locator('.table-bordered tbody tr').count()
console.log(tableRow);

for(let i=0; i<tableRow; i++){
const rows=await page.locator('.table-bordered tbody tr').nth(i).innerText();
console.log(rows);
}
})