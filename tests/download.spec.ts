 import {test , expect} from "@playwright/test"

import path from "path"
import fs from "fs"

 test("download file" , async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.getByPlaceholder("Enter text here",{exact:true}).fill(" my download file")
    await page.locator("#fileName").fill("newdatafile.txt");

    let [downloadfile] = await Promise.all([
      page.waitForEvent("download") ,
      page.locator("#downloadButton").click() 
  
    ])
    
   // console.log(await downloadfile.path());

   await downloadfile.saveAs(path.join("C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/downloadfolder","newdatafile.txt"));

  let downloadedfolder = "C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/downloadfolder";

  let filename = downloadfile.suggestedFilename();

  await downloadfile.saveAs(path.join(downloadedfolder,filename));

     let filepath=  path.join(downloadedfolder,filename)

  let data = fs.readFileSync(filepath , "utf-8")

  await expect(data).toContain("my download file")






 })


