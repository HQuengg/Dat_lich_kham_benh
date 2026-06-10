const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const authRoutes = require('./routes/auth.route')


// Cấu hình Middleware
app.use(cors()); // Cho phép Frontend kết nối
app.use(express.json()); // Đọc dữ liệu JSON gửi lên từ Frontend
app.use(express.urlencoded({ extended: true }));

// Link test kiểm tra xem Server chạy chưa
app.get('/', (req, res) => {
    res.json({ message: "Chào mừng bạn đến với API Hệ thống đặt lịch khám bệnh!" });
});
app.use('/api/auth/', authRoutes)

// Khởi chạy Server
app.listen(PORT, () => {
    console.log(`🚀 Server Backend đang chạy mượt mà tại cổng: http://localhost:${PORT}`);
});