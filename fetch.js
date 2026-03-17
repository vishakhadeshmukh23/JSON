import fs from "fs";
const raw = fs.readFileSync("./data.json", "utf-8");
const data = JSON.parse(raw);
data.city = "Pune";

const stringData = JSON.stringify(data);
fs.writeFileSync("./data.json", stringData, "utf-8")


// const fs = require("fs");

// const raw = fs.readFileSync("./data.json", "utf-8");
// const data = JSON.parse(raw);
// data.city = "Pune";

// const stringData = JSON.stringify(data, null, 2);
// fs.writeFileSync("./data.json", stringData, "utf-8");

// // console.log("✅ File updated successfully!");
// console.log("Updated data:", data);
