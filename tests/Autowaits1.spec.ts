import {test} from "@playwright/test"
 test.use({actionTimeout:20000})

test("Auto-waits" , async({page})=>{
     await page.setDefaultTimeout(10000);
     page.goto("https://practicetestautomation.com/practice-test-login/")
     await page.getByLabel("User",{exact:true}).fill("student",{timeout:3000})
     await page.getByLabel("Password",{exact:true}).fill("Password123");
     await page.getByRole("button",{name:"Submit"}).click()


})


test("Auto-wait2", async({page})=>{
    
     page.goto("https://practicetestautomation.com/practice-test-login/")
     await page.getByLabel("User",{exact:true}).fill("student")
     await page.getByLabel("Password",{exact:true}).fill("Password123");
     await page.getByRole("button",{name:"Submit"}).click()


})