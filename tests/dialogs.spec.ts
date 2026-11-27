import {test , expect} from "@playwright/test"

test("dialogs", async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.getByRole("button",{name:"Simple Alert"}).click();
  await page.waitForTimeout(5000);
  await page.getByRole("button",{name:"Confirmation Alert"}).click();
  await page.waitForTimeout(5000);
  await page.getByRole("button",{name:"Prompt Alert"}).click();
  await page.waitForTimeout(5000);  



//! event listener

page.once("dialog" , async(dialog)=>{
if(dialog.type()== "alert")
{ 
    await dialog.accept();   
}
else if(dialog.type()== "confirm")
    {
        await dialog.accept();
    } 
else if(dialog.type()== "prompt"){

    await dialog.accept("")
}

})
})

test.only("dialog handle" , async({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/");

 await page.getByRole("button",{name:"Simple Alert"}).click();

 page.once("dialog", async(dialog)=>{

    if (dialog.type()=="alert"){
        await dialog.accept()
    }
    else if(dialog.type()=="confirm"){
        await dialog.accept();
        console.log(await dialog.message());
    }
    else if(dialog.type()=="prompt"){
        console.log(await dialog.defaultValue());
        await dialog.accept("Dnyanesh");
    }
 })

 await page.getByRole("button",{name:"Confirmation Alert"}).click();

 
 page.once("dialog",async(dialog)=>{

      if (dialog.type()=="alert"){
        await dialog.accept()
    }
    else if(dialog.type()=="confirm"){
        await dialog.accept();
        console.log(await dialog.message());
    }
    else if(dialog.type()=="prompt"){
        console.log(await dialog.defaultValue());
        await dialog.accept("Dnyanesh");
    }
 })
 


    
 })




