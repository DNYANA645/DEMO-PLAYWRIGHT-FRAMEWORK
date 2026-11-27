import {test} from "@playwright/test"

import path from "path"
test ("upload file" , async({page})=>{
  
    //first aproach 

    await page.goto("https://testautomationpractice.blogspot.com/");

    // await page.locator('#singleFileInput').setInputFiles("C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/upload_files/file1.txt");

    // await page.getByRole("button" , {name:"Upload Single File",exact:true}).click();

    // await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/upload_files/file1.txt","C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/upload_files/file2.txt"]);

    // await page.getByRole("button" , {name:"Upload Multiple Files",exact:true}).click();

    //second aproach 
//    console.log(__dirname)
//    await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../upload_files/file1.txt")]);
//    await page.getByRole("button" , {name:"Upload Single File", exact:true}).click()

   //3rd aproach 
   
   await page.locator("#singleFileInput").setInputFiles("C:/Users/VICTUS/OneDrive/Desktop/file-1.txt");
   



})