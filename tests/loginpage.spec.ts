import {test} from "@playwright/test" ;
import Login from "../pageobjectmodel/loginpage.page" ;
import data from "../DDT/loginpage.json" ;


test("pom login" , async({page})=>{
   
    // creating object of POM class 
    let LoginPage = new Login(page)

    await page.goto("https://practicetestautomation.com/practice-test-login/");

    await LoginPage.txtusername.fill("student");

    await LoginPage.txtpassword.fill("Password123");

    await LoginPage.btnSubmit.click();

})

test("Pom method", async({page})=>{
  
    let LoginPage = new Login(page);
     await LoginPage.loginMethod("https://practicetestautomation.com/practice-test-login/","student","Password123");

})



test("Pom-method+DDT", async({page})=>{

    for(let testdata of data.valid){
      let LoginPage = new Login(page);
      await LoginPage.loginMethod(testdata.url,testdata.username,testdata.password);
    }

})


test.only("pom+ddt login", async({page})=>{
// creating object of pom class
   let LoginPage = new Login(page);

   for(let testdata of data.valid){
     let url = testdata.url;
     let username = testdata.username;
     let password = testdata.password;
    
     await page.goto(url);
     await LoginPage.txtusername.fill(username);
     await LoginPage.txtpassword.fill(password);
     await LoginPage.btnSubmit.click();
    
   }


})

