// import express from "express";
// import cors from "cors";

// import db from "./config/db.js";


// const app = express();

// app.use(cors());
// app.use(express.json());

// // LOGIN API
// app.post("/api/login", (req, res) => {
//   const { email, password } = req.body;

//   const sql = "INSERT INTO users (email, password) VALUES (?, ?)";

//   db.query(sql, [email, password], (err, result) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({ message: "DB error" });
//     }

//     res.json({ message: "Saved successfully" });
//   });
// });

// app.listen(5000, () => {
//   console.log("Backend running on port 5000 🚀");
// });






import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);

app.listen(5000, () => {
  console.log("Server running on 5000");
});
