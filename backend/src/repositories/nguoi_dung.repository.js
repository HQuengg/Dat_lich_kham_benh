const db = require("../config/db");

const findByEmail = async (email) => {

    const [rows] = await db.query(
        `
        SELECT *
        FROM nguoi_dung
        WHERE Email = ?
        `,
        [email]
    );

    return rows[0];
};

const create = async (user) => {

    const [result] = await db.query(
        `
        INSERT INTO nguoi_dung
        (
            Ten_nguoi_dung,
            Email,
            Mat_khau,
            Phan_quyen
        )
        VALUES (?, ?, ?, ?)
        `,
        [
            user.tenNguoiDung,
            user.email,
            user.matKhau,
            user.phanQuyen
        ]
    );

    return result.insertId;
};

module.exports = {
    findByEmail,
    create
};