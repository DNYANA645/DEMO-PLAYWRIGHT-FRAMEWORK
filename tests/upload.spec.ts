import {test} from "@playwright/test"
import { log } from "console";
import path from "path"
test("upload files",async({page})=>{
    // frist approach
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator('#singleFileInput').setInputFiles("C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/upload_files/file1.txt");
    await page.getByRole("button",{name:"Upload Single File",exact:true}).click();
    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/upload_files/file1.txt","C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/upload_files/file2.txt"]);
    await page.getByRole("button",{name:"Upload Multiple Files",exact:true}).click();
    
    
    
   //2nd approach
   console.log(__dirname)     
    await page.locator('#singleFileInput').setInputFiles([path.join(__dirname,"../upload_files/file1.txt"),])
    await page.getByRole("button",{name:"Upload Single File",exact:true}).click();

     


    //3rd appraoch 
    await page.locator('#singleFileInput').setInputFiles("C:/Users/VICTUS/OneDrive/Desktop/Folder from local device.txt");
    await page.getByRole("button",{name:"Upload Single File",exact:true}).click();
    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/VICTUS/OneDrive/Desktop/Folder from local device.txt","C:/Users/VICTUS/OneDrive/Desktop/Folder from local device -2.txt"]);
    await page.getByRole("button",{name:"Upload Multiple Files",exact:true}).click();
    console.log();

})