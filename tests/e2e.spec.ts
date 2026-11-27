
import {test} from "@playwright/test"

test("getBymethods", async({page})=>{
  for (let i = 1 ; i<=10 ; i++){
  
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  await page.getByLabel('Email',{exact:true}).fill("abc@gamail.com");
  await page.getByPlaceholder('••••••').fill("A@123456");
  await page.getByRole("button",{name:"Sign In"}).click();
  await page.getByTestId("nav-events").click();
  await page.getByTitle("EventHub — Discover & Book Events").isVisible()
  await page.getByTestId("book-now-btn").nth(1).click();
  await page.getByRole("button",{name:"+"}).click();
  await page.getByPlaceholder("Your full name",{exact:true}).fill("Dnyanesh S");
  await page.getByLabel("Email").fill("abc@gmail.com");
  await page.getByPlaceholder("+91 98765 43210",{exact:true}).fill("1234567890");
  await page.getByRole("button",{name:"Confirm Booking"}).click();
  await page.getByRole("button",{name:"View My Bookings"}).click();
  await page.getByRole("button",{name:"Cancel Booking"}).first().click();
  await page.getByRole("button",{name:"Yes, cancel it"}).click();
  // await page.getByRole("button",{name:"Logout"}).click();
  }
})


