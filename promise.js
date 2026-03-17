// function examResult(){
//     return new Promise((resolve, reject) => {
//         let pass = true;
//         if(pass){
//             resolve("you are passed");
//         }else{
//             reject("you are failed");
//         }
//     });
// }
// examResult()
//   .then((msg) => console.log(msg))
//   .catch((err) => console.log(err));

// const { useCallback } = require("react");

// let examResult = new Promise((resolve, reject) => {
//   let marks = 30;

//   if (marks >= 35) {
//     resolve("You are passed ✅");
//   } else {
//     reject("You are failed ❌");
//   }
// });
// examResult
// .then((msg) =>{
//   console.log(msg);
// })
// .catch((err) =>{
//   console.log(err);
// });





//! Asynchronus and synchronus

// console.log("Start");
// setTimeout (() =>{
//   console.log("this is seconds");

// }, 2000);
// console.log("this is last");

// console.log("start");
// const roll = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// roll.forEach(r =>{
//   console.log(r)

// })
// console.log("end");


// console.log("karuna");
// setTimeout(()=>{
//   console.log("vishakha");
// }, 6000);
// // console.log("vishakha");
// console.log("anshu");


// function myfun(){
//   console.log("inside functon");
  
// }
// myfun()
// console.log("start")
// myfun()
// console.log("end");




//! Await 

// function fetchdata(){
//   return new Promise((resolve)=>{
//     setTimeout(()=>{
//       resolve("I hate you");
//     }, 3000);

//   });
// }
// async function getData(){
//   let result = await fetchdata();
//   console.log(result);
// }
// getData();






//!  callback function

// console.log("Start");

// function getName(name, callback){
//   setTimeout(()=>{
//     console.log("inside SetTimeOUt")
//     callback(name);
//   }, 2000);
// }
// const nm = getName("Sonam", (nm)=>{
//   console.log(nm);

// });
// console.log("End");







// function greet(){
//   console.log("Hello" + " " + "Vishu");
// }
// function asargument(karuna){
//   let name = "vishu Deshmukh";
//   karuna(name);
// }
// asargument(greet);




// function getData(anshu){
//   setTimeout(()=>{
//     let data = "pizza aa gya anshu ko caall kartr huisjnfuis dfkghdufj";
//     anshu(data);
//   }, 4000);
// }
// getData((karuna)=>{
//   console.log(karuna);
  
// });




//! Primise

// let promise = new Promise((resolve, recject) => {
//   console.log("Task start hua (Pending state");
  
//   let examPass = true;

//   setTimeout(() => {
//     if (examPass) {
//       resolve("exam pass");
//     } else {
//       recject("exam fail");
//     }
//   }, 3000);
// });
// console.log(promise);

// promise
//   .then((result) => {
//     console.log(result);
//     console.log(" Ab state: Fulfilled");
    
//   })
//   .catch((error) => {
//     console.log(error);
//     console.log(" Ab state: Rejected");
    
//   });




// let Karuna = new Promise((resolve, reject)=>{
//   let pizzaOder = true;
//   if(pizzaOder){
//     resolve("mil gya");
    
//   }else{
//     reject("nhi mila");
    
//   }
// });
// Karuna
// .then((result)=>{
//   console.log("complited")  
//   console.log("mil gya");
  
// })
// .catch((error)=>{
//   console.log("fulfil");
//   console.log("nhi mila ");
  
// })






// ! CLOSURE

// function outer(){
//     let count = 0;

//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner
// }
// let counter = outer();
// counter();
// counter();




//! Call() method :- call() → comma separated arguments
//! Function turant call karta hai

// let name = {
//     firstname: "Akshay",
//     lastname: "Saini",
// }
// let printFullName = function(hometown, state){
//     console.log(this.firstname + " " + this.lastname);
// }
// printFullName.call(name, "Dehradun", "Uttarakhand");



// //? function borrowing

// let name2 ={
//     firstname: "Sachin",
//     lastname: "Tendulkar",
// }
// printFullName.call(name2, "Mumbai", "Maharashtra");

//! apply() :- apply me kya hota hai ki isme hume ho (apply() me hum arguments array ke form me dete hain).
//! Function turant call karta hai.
// printFullName.apply(name2, ["Mumbai", "Maharashtra"]);       




//! Bind()
//! Function turant call nahi karta
//! Ek naya function return karta hai
//! Baad me call karte hain

// let users ={
//     name: "vishakha",
//     name2 : "vishu"
// }

// function showName(){
//     console.log(this.name, this.name2);

// }
// let myName = showName.bind(users);
// myName();