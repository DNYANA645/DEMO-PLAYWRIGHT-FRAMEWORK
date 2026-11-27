import {test} from "@playwright/test";
test("form", async ({page}) => {
   await page.goto("https://demoqa.com/automation-practice-form");
   await page.locator('[id="firstName"]').fill("dnyanesh");
   await page.locator('#lastName').fill("shinde");
   await page.locator('//input[@id="userEmail"]').fill("abc@gmail.com");
   await page.locator('[id="gender-radio-1"]').click();
   await page.locator('//input[@id="userNumber"]').fill("1234567890");
   await page.locator('input[class="form-control"][type="text"]').fill("01 Oct 2026");
   await page.locator('[class="subjects-auto-complete__input-container css-19bb58m"]').fill("Maths");
   await page.locator('[class="form-check-input"][type="radio"][value="Male"]').click();
   await page.locator('[id="currentAddress"]').fill("bnaglore");


});