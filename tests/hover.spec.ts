import {test} from "@playwright/test"

test("hover" , async({page})=>{
  await page.goto("https://tutorialsninja.com/demo/");

  await page.getByRole("link",{name:"Desktops"}).hover();

});