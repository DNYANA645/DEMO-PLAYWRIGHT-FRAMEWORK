import {test} from "@playwright/test"

test("date" , async({page})=>{
   
    await page.goto("https://demoapps.qspiders.com/ui/datePick?sublist=0");

    await page.getByPlaceholder("Select A Date",{exact:true}).fill("05/11/2026")


})