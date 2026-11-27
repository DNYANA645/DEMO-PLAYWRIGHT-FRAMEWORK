import {test,expect} from "@playwright/test"


test.only("frame intr", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  const frame2 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"})

  await frame2?.locator('//input[@name="mytext1"]').fill("hello");



    // //!APPROACH 1-->
     await page.frameLocator('//frame[@src="frame_1.html"]').locator('[name="mytext1"]').fill("hello")

    let frame1=await page.frameLocator('//frame[@src="frame_1.html"]')
    await frame1.locator('[name="mytext1"]').fill("hello")


    // //!APPROACH 2-->
    // let frame2=await page.locator('//frame[@src="frame_2.html"]').contentFrame()
    // await frame2.locator('[name="mytext2"]').fill("bye")

    // //? Do for frame5 and frame4
})

test("nested frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame3=await page.frameLocator('//frame[@src="frame_3.html"]')
    await frame3.locator('[name="mytext3"]').fill("hello")

    //  case 1
    // let innerframe=await frame3.frameLocator('//iframe').locator('(//div[@class="AB7Lab Id5V1"])[2]')
    // await innerframe.check()

    // await expect(innerframe).toBeChecked()
    
    //!case 2
    let innerframe=await frame3.frameLocator('//iframe')
    let innerLocator=innerframe.locator('(//div[@class="AB7Lab Id5V1"])[2]')
    await innerLocator.check()

    await expect(innerLocator).toBeChecked()




})