const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");

const validateEmail =  require("../middlewares/validate-email.middleware");

router.post(
    "/send-otp",
    validateEmail,
    authController.sendOtp
);

router.post(
    "/verify-otp",
    authController.verifyOtp
);

module.exports = router;