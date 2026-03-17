// script.js
// fetch("frist.json") // JSON file load karo
//   .then(response => response.json()) // JSON string → object
//   .then(data => {
//     data.forEach(student => {
//       console.log(student.name + " - " + student.age);
//     });
//   })
//   .catch(error => console.log("Error:", error));





//   //! 1. .json() method
// Ye response body ko JSON format me parse karta hai.

// Output ek JavaScript object/array hota hai.

// Iska use tab hota hai jab server se data JSON format me aata hai.

// Example:

// async function getData() {
//   let response = await fetch("https://jsonplaceholder.typicode.com/users");
//   let data = await response.json(); // JSON string → JS object
//   console.log(data); // Array of users
// }
// getData();


// 📌 Kaam ka shortcut → Agar server JSON bhej raha hai, to .json() use karo.




// ! 2. .text() method
// Ye response body ko simple text (string) ke roop me return karta hai.

// Iska use tab hota hai jab server plain text, HTML code, XML, ya kuch raw data bhej raha ho.

// Example:
// async function getText() {
//   let response = await fetch("https://www.example.com");
//   let text = await response.text(); // Response → String
//   console.log(text); // pura HTML as text
// }
// getText();





// 📌 Kaam ka shortcut → Agar server text, HTML ya plain data bhej raha hai, to .text() use karo.

//! 3. Difference table
// Feature	.json()	.text()
// Output type	JavaScript object / array	String (text)
// Use case	JSON data parse karne ke liye	Plain text/HTML/XML lene ke liye
// Parsing	JSON string ko JS object me convert karta hai	Raw string hi return karta hai

//! 💡 Easy Example for both

// async function example() {
//   let jsonResponse = await fetch("https://jsonplaceholder.typicode.com/users");
//   console.log(await jsonResponse.json()); // JS object

//   let textResponse = await fetch("https://www.example.com");
//   console.log(await textResponse.text()); // HTML string
// }
// example();