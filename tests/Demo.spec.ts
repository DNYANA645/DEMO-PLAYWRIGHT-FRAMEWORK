import { test } from "@playwright/test";
 
    test.describe("login",async()=>{
     test.only("login with valid credentials",async({page})=>{
         console.log("login with valid credentials");
      });
     test("login with invalid username",async({page})=>{
          console.log("login with invalid username");
      });
     test("login with invalid password",async({page})=>{
             console.log("login with invalid password");
     });

    })