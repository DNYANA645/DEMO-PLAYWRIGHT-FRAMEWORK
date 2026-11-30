import {test} from "@playwright/test" ;

//? beforeAll() -- is hook that executes only once before the execution of all test cases in the scope .
test.beforeAll(async()=>{
   console.log("read excel");
   console.log("connect connecttion");

})
test("test1", async()=>{
   console.log("add user")
})
test("test2", async()=>{

   console.log("edit user")    
})
test("test3", async()=>{
    console.log("delete user")    
});

/** 
login 
ready for action
add user
edit user
delete user

*/

//? beforeEach() is hook that executes before every individual test case.
test.beforeEach(async({page})=>{
   console.log("lounch the browser");
   console.log("launch the url");
   console.log("login");
   await page.goto("https://www.flipkart.com/")

})

test("test1-q", async()=>{
   console.log("add user")
})
test("test2-w", async()=>{

   console.log("edit user")    
})
test("test3-e", async()=>{
    console.log("delete user")    
});



test.afterAll(async()=>{
console.log("discconnect database");
console.log("deleteing the temporary testdata");
console.log("generates report")

})