import {test , expect} from "@playwright/test"
import{verifyTitleAndURL} from "../Utilities/playwrightutility";

const homeURl = "https://testautomationpractice.blogspot.com/" ;

test("verify page title  and url", async({page})=>{

   await page.goto("https://testautomationpractice.blogspot.com/");

   let locator= await page.getByLabel("Name:" ,{exact:true})

   await verifyTitleAndURL(page ,"Automation Testing Practice",homeURl);


})
