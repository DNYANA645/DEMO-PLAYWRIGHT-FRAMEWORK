import {test, chromium} from "@playwright/test";

// test("locator", async ({page})=>{
//     await page.goto("https://practicetestautomation.com/practice-test-login/ ")

//     await page.locator('input#username').fill('student');
//     await page.locator('input#password').fill('password123')
//     await page.locator('button#confirm').click;
// })


test("locator", async ({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/login ")

    await page.locator('input#email').fill('student');//attribute
    await page.locator('input#password').fill('Password123'); //attribute
    await page.locator('button[type="submit"]').click();
}) 