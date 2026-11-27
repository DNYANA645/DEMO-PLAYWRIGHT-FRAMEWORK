import {test} from "@playwright/test"

test("getbylocator", async({page})=>{
   await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
   await page.getByLabel("Name",{exact:true}).fill("Dnyanesh")

  await page.getByPlaceholder("Enter Your Email",{exact:true}).fill("adc@gamil.com")

  await page.getByText("Write a script to enter data into Text field?",{exact:true}).click

  await page.getByAltText("signin").click

  await page.getByRole("button").click

  await page.getByTestId("" ,)
})