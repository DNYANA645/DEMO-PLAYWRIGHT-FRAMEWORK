import {test} from "@playwright/test"

test("webelement ", async({page})=> {
   await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
   await page.locator("#name").type("demo")
   await page.locator("#name").type("demo123")
   await page.locator("#name").fill("demo")
   const a = await page.locator("//div").allTextContents();
   console.log(a);


   const b = await page.locator("//div").allInnerTexts();
   console.log(b);

  let c = await page.locator("//div").all();
  console.log(c);

})