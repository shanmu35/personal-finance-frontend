// const db = require("../config/db");

// // REGISTER USER
// exports.registerUser = (req, res) => {
//   const { name, email, password } = req.body;

//   if (!name || !email || !password) {
//     return res.status(400).json({ message: "All fields required" });
//   }

//   const sql =
//     "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

//   db.query(sql, [name, email, password], (err, result) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({ message: "DB error" });
//     }

//     res.status(201).json({
//       message: "User registered successfully",
//       userId: result.insertId,
//     });
//   });
// };





// import db from "../config/db.js";
// import bcrypt from "bcryptjs";

// /* REGISTER */
// export const registerUser = async (req, res) => {
//   const { email, password } = req.body;

//   const hashedPassword = await bcrypt.hash(password, 10);

//   const sql =
//     "INSERT INTO users (email, password) VALUES (?, ?)";

//   db.query(sql, [email, hashedPassword], (err) => {
//     if (err) {
//       return res.status(400).json({ message: "User already exists" });
//     }
//     res.json({ message: "User registered successfully" });
//   });
// };

// /* LOGIN */
// export const loginUser = (req, res) => {
//   const { email, password } = req.body;

//   const sql = "SELECT * FROM users WHERE email = ?";

//   db.query(sql, [email], async (err, result) => {
//     if (err || result.length === 0) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const user = result[0];
//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(401).json({ message: "Wrong password" });
//     }

//     res.json({
//       message: "Login success",
//       userId: user.id
//     });
//   });
// };






import db from "../config/db.js";
import bcrypt from "bcryptjs";

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (email, password) VALUES (?, ?)";

  db.query(sql, [email, hashedPassword], (err, result) => {
    if (err) {
      res.status(500).json({ message: "DB Error" });
    } else {
      res.json({ message: "User saved" });
    }
  });
};
