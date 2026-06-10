const db = require("../config/db");

const createOtp = async (
    email,
    otpHash,
    expiresAt
) => {

    const [result] = await db.query(
        `
        INSERT INTO Ma_OTP
        (
            Email,
            Otp_hash,
            Loai_otp,
            Het_han_luc
        )
        VALUES (?, ?, ?, ?)
        `,
        [
            email,
            otpHash,
            "REGISTER",
            expiresAt
        ]
    );

    return result.insertId;
};

const findLatestOtp = async (
    email
) => {

    const [rows] = await db.query(
        `
        SELECT *
        FROM otp_verifications
        WHERE Email = ?
        ORDER BY Ma_otp DESC
        LIMIT 1
        `,
        [email]
    );

    return rows[0];
};

module.exports = {
    createOtp,
    findLatestOtp
};