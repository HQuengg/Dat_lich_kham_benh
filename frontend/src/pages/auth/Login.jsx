import { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, Heart } from "lucide-react";

// ─── Google "G" multicolour logo ────────────────────────────────────────────
const GoogleIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04
         2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23
         1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99
         20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43
         8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97
         1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53
         6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

// ─── Facebook "f" logo ───────────────────────────────────────────────────────
const FacebookIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="#ffffff"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388
      10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669
      4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491
      0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612
      23.027 24 18.062 24 12.073z" />
  </svg>
);

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Hiệu ứng fade-in khi tải trang
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("✅ MediCare Login payload:", { email, password, rememberMe });
  };

  const inputClass =
    "w-full py-3 border border-gray-200 rounded-xl text-sm text-gray-900 " +
    "placeholder-gray-400 bg-gray-50 hover:bg-white " +
    "focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent " +
    "transition-all duration-200";

  return (
    <div className="min-h-screen flex flex-row w-full overflow-x-hidden">
      
      {/* ══════════════════════════════════════════════════════════════════
          BÊN TRÁI: Banner Màu Xanh & Ảnh Bác Sĩ (Luôn luôn hiện, chiếm 50%)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="flex-1 relative overflow-hidden">
        {/* Ảnh nền */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80')",
          }}
          role="img"
          aria-label="Bác sĩ chuyên nghiệp"
        />

        {/* Lớp phủ màu xanh y tế chuyên nghiệp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(155deg, rgba(6,78,59,0.92) 0%, rgba(4,120,87,0.78) 55%, rgba(17,94,52,0.70) 100%)",
          }}
        />

        {/* Nội dung Banner chữ trắng */}
        <div className="relative h-full flex flex-col justify-end p-12 xl:p-16 z-10">
          <span className="inline-flex items-center gap-1.5 text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <Heart className="w-3 h-3 fill-emerald-300" />
            Nền tảng y tế số
          </span>

          <h2 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight mb-4">
            Chăm sóc sức khỏe <br />toàn diện
          </h2>

          <p className="text-emerald-100/90 text-base xl:text-lg leading-relaxed max-w-sm mb-8">
            Nền tảng y tế số giúp bạn kết nối với bác sĩ hàng đầu và quản lý
            hồ sơ sức khỏe một cách an toàn, bảo mật.
          </p>

          {/* Các thông số thống kê bên dưới ảnh */}
          <div className="flex items-center gap-8">
            {[
              { number: "500+", label: "Bác sĩ" },
              { number: "50K+", label: "Bệnh nhân" },
              { number: "98%", label: "Hài lòng" },
            ].map(({ number, label }) => (
              <div key={label}>
                <p className="text-2xl font-extrabold text-white">{number}</p>
                <p className="text-emerald-200/80 text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          BÊN PHẢI: Form Đăng nhập (Luôn chiếm 50% màn hình)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="flex-1 flex items-center justify-center bg-white px-8 py-12 md:px-12 lg:px-16 xl:px-20">
        <div
          className={`w-full max-w-md transition-all duration-700 ease-out
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
              <Heart className="w-5 h-5 text-white fill-white" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              MediCare
            </span>
          </div>

          {/* Tiêu đề */}
          <div className="mb-8">
            <h1 className="text-[2rem] font-extrabold text-gray-900 leading-tight mb-1.5">
              Đăng nhập
            </h1>
            <p className="text-gray-500 text-sm">
              Chào mừng bạn quay trở lại với hệ thống
            </p>
          </div>

          {/* Form nhập liệu */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập địa chỉ email"
                  className={`${inputClass} pl-10 pr-4`}
                />
              </div>
            </div>

            {/* Mật khẩu */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className={`${inputClass} pl-10 pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Ghi nhớ & Quên mật khẩu */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-800">
                  Ghi nhớ đăng nhập
                </span>
              </label>

              <a href="#" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
                Quên mật khẩu?
              </a>
            </div>

            {/* Nút đăng nhập chính */}
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl text-sm shadow-sm hover:shadow-lg hover:shadow-emerald-200/60 transition-all duration-200"
            >
              Đăng nhập
            </button>
          </form>

          {/* Đường gạch ngang */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 whitespace-nowrap">
              Hoặc đăng nhập với
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Mạng xã hội */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2.5 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <GoogleIcon />
              Google
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#1877F2] hover:bg-[#1464d8]"
            >
              <FacebookIcon />
              Facebook
            </button>
          </div>

          {/* Đăng ký */}
          <p className="mt-7 text-center text-sm text-gray-500">
            Chưa có tài khoản?{" "}
            <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-700">
              Đăng ký ngay
            </a>
          </p>
        </div>
      </div>

    </div>
  );
}