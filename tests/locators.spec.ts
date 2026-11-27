// import {test} from "@playwright/test";

// test("locator", async({page})=>{
//      await page.goto("https://practicetestautomation.com/practice-test-login/");
//      await page.locator('//input/parent::div').fill("student");
//      await page.locator('[type="password"]').fill("Password123");
//      await page.locator('//button[@id="submit"]').click();
    
// })
import{test,expect} from "@playwright/test"
test('Rahul Shetty', async({page})=>{
await page.goto("https://eventhub.rahulshettyacademy.com/login")
await page.locator("//a[text()='Register']").click()
await page.locator("//input[@id ='register-email']").fill("mailto:Harsha13@gmail.com")
await page.locator("//input[@placeholder='Min 8 chars, uppercase, number & symbol']").fill("Harsha@12346")
await page.locator("//input[@placeholder = 'Repeat your password']").fill("Harsha@12346")
await page.locator("//button[@type ='submit']").click()
await page.locator("//a[text()='Events']").click()
await page.locator("//button[@type='button']").click()
await page.locator("//input[@id='event-title-input']").fill("Customised Movie")
await page.locator("//textarea[@placeholder = 'Describe the event…']").fill("Customised the movies and add it")
await page.locator("//(select[@id ='category']").selectOption("Sports")
})

test.only('Rahul Shetty11', async({page})=>{
await page.goto("https://eventhub.rahulshettyacademy.com/login")
await page.locator("//input[@id ='email']").fill("Harsha@gmail.com")
await page.locator("//input[@id ='password']").fill("Harsha@1234")
await page.locator("//button[@type ='submit']").click()
await page.locator("//a[text()='Events']").click()
await page.locator("//button[@type='button']").click()
await page.locator("//input[@id='event-title-input']").fill("Customised Movie")
await page.locator("//textarea[@placeholder = 'Describe the event…']").fill("Customised the movies and add it")
await page.locator("//select[@id ='category']").selectOption("Sports")


})
