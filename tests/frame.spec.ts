import{test , expect} from "@playwright/test"

test("frame introduction" , async({page})=>{
 
    await page.goto("https://ui.vision/demo/webtest/frames/");

         let frames = await page.frames()
         for(let frame of frames)
         {
            console.log(await frame.title()) //7 (5 by frame tag , 1 by iframe , 1 whole page)
         }
  
         //!approach 1 -->
         const frame1 = await page.frameLocator('//frame[@src="frame_1.html"]');

         await frame1.locator('//input[@name="mytext1"]').fill("heloooooooooooooo");

         //! approach 2 -->

        const frame2 = await page.locator('//frame[@src="frame_2.html"]').contentFrame();
         
        await frame2.locator('//input[@name="mytext2"]').fill("byeeeeeeeeeeeeeee");

        //? do for frame 4 and frame 5
})

test("nested frame" ,async({page})=>{
  await page.goto("https://ui.vision/demo/webtest/frames/");

  const frame3 = await page.frameLocator('//frame[@src="frame_3.html"]');
 
   await frame3.locator('//input[@name="mytext3"]').fill("hello JIO");

//! case 1 -->
 const innerframe = await frame3.frameLocator('//iframe').locator('//div[@class="AB7Lab Id5V1"]').nth(1)

 await innerframe.check();

 await expect(innerframe).toBeChecked();

 //! case 2 -->

 const innerframe2 = await frame3.frameLocator('//iframe')

 const innerloactor = await innerframe2.locator('#i21')

await innerloactor.check();

await expect(innerloactor).toBeChecked();



})

test.only("date", async({page})=>{

 await page.goto("https://demoapps.qspiders.com/ui/datePick?sublist=0");

 await page.getByPlaceholder("Select A Date",{exact:true}).fill("3/11/2026");


})