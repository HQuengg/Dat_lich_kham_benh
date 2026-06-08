import { useState } from "react";
import { Link } from "react-router";
import { Mail, Lock, Phone, Eye, EyeOff } from "lucide-react";
import { AuthLayout } from "../../components/AuthLayout";

export function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    setIsOtpSent(true);
  };

  return (
    <AuthLayout>
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          Đăng ký tài khoản
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Trở thành thành viên để tận hưởng các dịch vụ y tế trực tuyến
        </p>
      </div>

      <div className="mt-8">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium leading-6 text-gray-900"
            >
              Email
            </label>
            <div className="relative mt-2">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Nhập địa chỉ email"
                className="block w-full rounded-lg border-0 py-2.5 pl-10 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium leading-6 text-gray-900"
            >
              Số điện thoại <span className="text-red-500">*</span>
            </label>
            <div className="relative mt-2 flex rounded-lg shadow-sm">
              {/* FIX LỖI 2: Đổi "flex-grow" thành "grow" theo khuyến nghị của Tailwind */}
              <div className="relative grow focus-within:z-10">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Nhập số điện thoại"
                  className="block w-full rounded-none rounded-l-lg border-0 py-2.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 transition-all"
                />
              </div>
              <button
                type="button"
                onClick={handleSendOtp}
                className="relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-lg px-3 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-inset ring-gray-300 hover:bg-emerald-50 focus:z-10 bg-white transition-colors whitespace-nowrap"
              >
                {isOtpSent ? "Gửi lại OTP" : "Xác thực OTP SMS"}
              </button>
            </div>
          </div>

          {isOtpSent && (
            <div>
              <label
                htmlFor="otp"
                className="block text-sm font-medium leading-6 text-gray-900"
              >
                Mã OTP
              </label>
              <div className="mt-2">
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  required
                  placeholder="Nhập mã 6 số"
                  className="block w-full rounded-lg border-0 py-2.5 text-center tracking-widest text-lg text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:leading-6 transition-all"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium leading-6 text-gray-900"
            >
              Mật khẩu
            </label>
            <div className="relative mt-2">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                placeholder="Tạo mật khẩu"
                className="block w-full rounded-lg border-0 py-2.5 pl-10 pr-10 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 transition-all"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                ) : (
                  <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-start mt-4 mb-6">
            <div className="flex h-6 items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-600"
              />
            </div>
            <div className="ml-3 text-sm leading-6">
              <label htmlFor="terms" className="text-gray-600">
                Tôi đồng ý với{" "}
                <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-500">
                  Điều khoản dịch vụ
                </a>{" "}
                và{" "}
                <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-500">
                  Chính sách bảo mật
                </a>{" "}
                của ứng dụng.
              </label>
            </div>
          </div>

          <div>
            {/* FIX LỖI 3 & 4: Loại bỏ class thừa "focus-visible:outline" bị xung đột thuộc tính CSS với "focus-visible:outline-2" */}
            <button
              type="submit"
              className="flex w-full justify-center rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
            >
              Đăng ký
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Đã có tài khoản?{" "}
          <Link
            to="/login"
            className="font-semibold leading-6 text-emerald-600 hover:text-emerald-500"
          >
            Đăng nhập
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}