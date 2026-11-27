// // extract object without object destructuring.
// {
// const student ={
//     name: "John",
//     age: 20,
//     grade: "A"}

// const name = student.name;
// console.log(name); // Output: John
// }


// // extract object with object destructuring.
// {
// const student ={
//     name: "John",
//     age: 20,
//     grade: "A"}

// const { name, age, grade } = student;

// console.log(name); // Output: John
// console.log(age); // Output: 20
// console.log(grade); // Output: A
// }


// callback function
// function display (callback :()=> void) {
//     console.log("Before calling the callback function");
//     callback();
//     console.log("After calling the callback function");
// }
// display(()=>{
//     console.log("Inside the callback function");
// })


// callback + object without object destructuring.

// function displaystudent (callback :(student :{name : string , age:number })=> void) 
// { callback({name:"John",age:20});
// }
// displaystudent((student)=>{
//     console.log(student.name); // Output: John
//     console.log(student.age); // Output: 20     
// });


// callback + object with object destructuring.

// function displaystudent2 (callback :(student :{name : string , age:number })=> void) 
// { callback({name:"John",age:20});
// }

// displaystudent2(({name,age})=>{
//     console.log(name); // Output: John
//     console.log(age); // Output: 20     
// });


// connect  with playwright test framework.

// function test(testname : string , callback :(fixture :{page:string,browser :string, context:string})=> void)
// {
// callback({
//     page : "pageFixture",
//     browser : "browserFixture",
//     context : "contextFixture"
// })
// }
// test("login", ({page})=>{
//     console.log(page); // Output: pageFixture
// });

// let stri : string = "playwright"; 
// console.log(stri.length); // Output: 10

// let stri2 : string = "playwright";
// let count :number = 0;
// for ( let char of stri2) {
//     count ++ ;
// } 
// console.log(count );


// let a :null =null
// console.log(typeof(a)); //


// function defaultSolution(name: string, age: number): object {
//     let student = {
//         name: name,
//         age: age
//     };

//     return student;
// }

// console.log(defaultSolution("dnyanesh",21));

// function defaultSolution (num:number) {

//     let result: string = "";

//     if (num === 0) {
//         result = "Zero";
//     } else if (num > 0) {
//         if (num % 2 === 0) {
//             result = "Positive Even";
//         } else {
//             result = "Positive Odd";
//         }
//     } else {
//         if (num % 2 === 0) {
//             result = "Negative Even";
//         } else {
//             result = "Negative Odd";
//         }
//     }

//     return result;
// }


// function defaultSolution(student: { name: string; age?: number }) {
//     return student;
// }
// console.log(defaultSolution({name:"dkjhflaf",age:56}));

let a = null ;

console.log(typeof(a));
