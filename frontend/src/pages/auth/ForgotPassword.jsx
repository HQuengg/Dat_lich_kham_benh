import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Mail, ArrowLeft } from "lucide-react";
import { AuthLayout } from "../../components/AuthLayout";

export function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSendCode = (e) => {
    e.preventDefault();
    // FIX: Đổi từ /verify-otp thành /verifyotp để khớp chính xác với index.jsx
    navigate("/verifyotp?mode=reset");
  };

  return (
    <AuthLayout>
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          Khôi phục mật khẩu
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Nhập địa chỉ email liên kết với tài khoản của bạn để nhận mã xác thực.
        </p>
      </div>

      <div className="mt-8">
        <form className="space-y-6" onSubmit={handleSendCode}>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium leading-6 text-gray-900"
            >
              Email khôi phục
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nhapemail@domain.com"
                className="block w-full rounded-lg border-0 py-2.5 pl-10 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 transition-all"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
            >
              Gửi mã xác thực
            </button>
          </div>
        </form>

        <div className="mt-8 text-center">
          <Link
            to="/login"
            className="inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-500 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" />
            Quay lại Đăng nhập
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}