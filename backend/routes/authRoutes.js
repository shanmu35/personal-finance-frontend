// const express = require("express");
// const router = express.Router();
// const { registerUser } = require("../controllers/authController");

// router.post("/register", registerUser);

// module.exports = router;




// const express = require("express");
// const router = express.Router();

// const { registerUser } = require("../controllers/authController");

// router.post("/register", registerUser);

// module.exports = router;





// import express from "express";
// import { registerUser, loginUser } from "../controllers/authController.js";
// import db from "../config/db.js";


// const router = express.Router();

// router.post("/register", registerUser);
// router.post("/login", loginUser);

// export default router;






import express from "express";
import { loginUser } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", loginUser);

export default router;
