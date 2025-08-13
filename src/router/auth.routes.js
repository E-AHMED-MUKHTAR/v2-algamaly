const express = require('express');
const router = express.Router();
const authControll = require("../controller/auth.controller")
router.get("/loginPage", authControll.loginPage)
router.post("/check-user", authControll.checkUser)
router.post("/check-email", authControll.checkEmail)
router.post("/new-application", authControll.newApplication)
module.exports = router;

