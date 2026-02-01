// const mysql = require("mysql2");
// require("dotenv").config();

// const db = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME
// });

// db.connect((err) => {
//   if (err) {
//     console.log("DB Error ❌", err);
//   } else {
//     console.log("MySQL Connected ✅");
//   }
// });

// module.exports = db;




// import mysql from "mysql2";

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",        // unga mysql username
//   password: "password",// unga mysql password
//   database: "finance_app"
// });

// db.connect((err) => {
//   if (err) {
//     console.error("MySQL error:", err);
//   } else {
//     console.log("MySQL Connected");
//   }
// });

// export default db;



// import mysql from "mysql2";
// import dotenv from "dotenv";

// dotenv.config();

// const db = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });

// db.connect((err) => {
//   if (err) {
//     console.error("MySQL error:", err);
//   } else {
//     console.log("MySQL Connected ✅");
//   }
// });

// export default db;


import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "financeuser",
  password: "finance123",
  database: "finance_app"
});

db.connect((err) => {
  if (err) console.log(err);
  else console.log("MySQL Connected ✅");
});

export default db;



