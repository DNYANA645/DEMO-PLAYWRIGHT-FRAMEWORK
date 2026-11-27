import {test} from "@playwright/test";

import{ getCuurentdate, getDate, getRandomNumber, getRandomstring, getTimestamp} from "../Utilities/typescriptutility"


test("typescript utilities" , async()=>{


    let data = await getRandomNumber(121212121212, 202020202020)
     console.log(data)  



     let data1 = await getRandomstring(5);
     console.log(data1+"@gmail.com")


     let date = await getCuurentdate();

     console.log(date);

     let timestamp = await getTimestamp()
     console.log(timestamp) ;

     console.log(getDate(15));
})