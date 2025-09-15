const express = require("express");
const { registerUser, loginUser, checkUser } = require("../controllers/userController");
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/check", checkUser);

module.exports = router;
