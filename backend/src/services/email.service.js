const nodemailer = require("nodemailer");
const emailConfig = require('../config/email.config')
// const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//     }
// });

const sendOtpEmail = async (email, otp) => {
    await emailConfig.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Xác thực tài khoản",
        html: `
            <h2>Mã OTP của bạn</h2>
            <p>${otp}</p>
            <p>Mã có hiệu lực trong 5 phút.</p>
        `
    });
};

module.exports = {
    sendOtpEmail
};
