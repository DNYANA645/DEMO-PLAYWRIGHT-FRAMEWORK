import {test} from "@playwright/test"
import {readExcel, writeExcel} from  "../Utilities/excelutilities";
import {getRowvalues} from "../Utilities/excelutilities";
import{getCellvalue} from "../Utilities/excelutilities";


test("excel util", async()=>{

 let value = await (await readExcel("C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/DDT/excelfile1.xlsx","Sheet2"));

  console.log(value);

 let value1 = await getRowvalues("C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/DDT/excelfile1.xlsx","Sheet3", 3 )
  console.log(value1);

 await writeExcel("C:/Users/VICTUS/OneDrive/Desktop/Playwright-Evening/DDT/excelfile1.xlsx","Sheet6", 1,1,"Playwrong")

})