const authService = require("../services/auth.service");

const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        await authService.sendOtp(email);

        res.status(200).json({
            message: "OTP sent successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        await authService.verifyOtp(
            email,
            otp
        );

        res.status(200).json({
            message: "OTP verified"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    sendOtp,
    verifyOtp
};