const bcrypt = require("bcrypt");
const crypto = require('crypto');

const userRepository = require("../repositories/nguoi_dung.repository");

const otpRepository =  require("../repositories/otp.repository");

const emailService =   require("./email.service");

const sendOtp = async (email) => {
    const user =
        await userRepository.findByEmail(email);
    if (user) {
        throw new Error(
            "Email already exists"
        );
    }

    const otp = crypto.randomInt(100000,1000000).toString();

    const otpHash =
        await bcrypt.hash(
            otp,
            10
        );

    const expiresAt =
        new Date(
            Date.now() +
            5 * 60 * 1000
        );

    await otpRepository
        .createOtp(
            email,
            otpHash,
            expiresAt
        );

    await emailService
        .sendOtpEmail(
            email,
            otp
        );
};

module.exports = {
    sendOtp
};