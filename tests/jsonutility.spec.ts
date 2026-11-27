import {test} from "@playwright/test";

import {readJson} from "../Utilities/jsonutilities" ;

 let data = readJson("C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/DDT/loginpage.json");

 test("json", async()=>{

     console.log(data.valid)

 })