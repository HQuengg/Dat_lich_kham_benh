import { createBrowserRouter, Navigate } from "react-router-dom";

// Import Layouts
import RootLayout from "../components/common/RootLayout";

// Import Pages - Module Auth
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";

// Import Pages - Module Doctors
import DoctorSearch from "../pages/doctors/DoctorSearch";
import Doctor_ClinicDetail from "../pages/doctors/Doctor_ClinicDetail"; // Nhớ sửa lại chính tả file nếu bạn đổi tên nhé

// Import Pages - Module Booking
import BookingCalendar from "../pages/booking/BookingCalendar";
import BookingSummary from "../pages/booking/BookingSummary";

// Import Pages - Module Appointments
import AppointmentList from "../pages/appointments/AppointmentList";
import AppointmentDetail from "../pages/appointments/AppointmentDetail";
import OnlineRoom from "../pages/appointments/OnlineRoom";

// Import Pages - Module Profile
import UserProfile from "../pages/profile/UserProfile";
import FamilyRecord from "../pages/profile/FamilyRecord";
import HealthRecord from "../pages/profile/HealthRecord";

export const router = createBrowserRouter([
  // 1. Các Route thuộc nhóm Giao diện chính (Có đầy đủ Navbar & Footer)
  {
    path: "/",
    element: <RootLayout />,
    children: [
      // Trang chủ mặc định sẽ tự chuyển hướng hoặc hiển thị trang Tìm kiếm bác sĩ luôn
      { index: true, element: <Navigate to="/search" replace /> },
      
      // Module 2 & 3: Tìm kiếm & Xem chi tiết bác sĩ
      { path: "search", element: <DoctorSearch /> },
      { path: "doctor/:id", element: <Doctor_ClinicDetail /> },

      // Module 4: Tiến trình đặt lịch
      { path: "booking/:doctorId", element: <BookingCalendar /> },
      { path: "booking/summary", element: <BookingSummary /> },

      // Module 5: Quản lý lịch hẹn
      { path: "appointments", element: <AppointmentList /> },
      { path: "appointments/:id", element: <AppointmentDetail /> },

      // Module 1: Hồ sơ cá nhân & Người thân
      { path: "profile", element: <UserProfile /> },
      { path: "profile/family", element: <FamilyRecord /> },
      { path: "profile/health", element: <HealthRecord /> },
    ],
  },

  // 2. Các Route không dùng chung Navbar/Footer chính (Ví dụ: Trang Đăng nhập, Đăng ký)
  {
    path: "/auth",
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgot-password", element: <ForgotPassword /> },
    ],
  },

  // 3. Phòng khám Online (Thường cần toàn màn hình, không kèm Navbar/Footer để gọi video mượt mà)
  {
    path: "/online-room/:bookingCode",
    element: <OnlineRoom />,
  },

  // 4. Trang lỗi 404 (Nếu người dùng gõ bậy đường dẫn)
  {
    path: "*",
    element: (
      <div className="flex h-screen flex-col items-center justify-center bg-slate-100">
        <h1 className="text-4xl font-bold text-slate-800">404 - Không tìm thấy trang</h1>
        <p className="text-slate-600 mt-2">Đường dẫn bạn truy cập không tồn tại.</p>
        <a href="/" className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Quay lại trang chủ
        </a>
      </div>
    ),
  },
]);