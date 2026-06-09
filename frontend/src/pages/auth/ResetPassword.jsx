import { useState } from "react";
import { useNavigate } from "react-router";
import { Lock, Eye, EyeOff, CheckCircle } from "lucide-react";
import { AuthLayout } from "../../components/AuthLayout";

export function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleReset = (e) => {
    e.preventDefault();
    
    // Thêm logic kiểm tra khớp mật khẩu cơ bản nếu muốn
    if (password !== confirmPassword) {
      alert("Mật khẩu xác nhận không trùng khớp!");
      return;
    }

    setIsSuccess(true);
    setTimeout(() => {
      navigate("/login"); 
    }, 2000);
  };

  return (
    <AuthLayout>
      {isSuccess ? (
        <div className="text-center py-8">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mb-6">
            <CheckCircle className="h-8 w-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Đổi mật khẩu thành công!</h2>
          <p className="text-sm text-gray-600 mb-8">
            Mật khẩu của bạn đã được cập nhật. Bạn sẽ được chuyển hướng về trang đăng nhập.
          </p>
          
          {/* FIX 1: Thay thế Button thành công bằng button tiêu chuẩn */}
          <button 
            type="button"
            onClick={() => navigate("/login")} 
            className="flex w-full justify-center rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
          >
            Quay lại Đăng nhập ngay
          </button>
        </div>
      ) : (
        <div>
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Đặt lại mật khẩu
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Vui lòng nhập mật khẩu mới của bạn bên dưới.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleReset}>
            {/* FIX 2: Thay thế Input Mật khẩu mới bằng cấu trúc input thuần */}
            <div>
              <label className="block text-sm font-medium leading-6 text-gray-900">
                Mật khẩu mới
              </label>
              <div className="relative mt-2">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-lg border-0 py-2.5 pl-10 pr-10 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 transition-all"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {/* FIX 3: Thay thế Input Xác nhận mật khẩu mới bằng cấu trúc input thuần */}
            <div>
              <label className="block text-sm font-medium leading-6 text-gray-900">
                Xác nhận mật khẩu mới
              </label>
              <div className="relative mt-2">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="block w-full rounded-lg border-0 py-2.5 pl-10 pr-10 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 transition-all"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {/* FIX 4: Thay thế Button Submit cuối cùng */}
            <button 
              type="submit" 
              className="flex w-full justify-center rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors mt-6"
            >
              Cập nhật mật khẩu
            </button>
          </form>
        </div>
      )}
    </AuthLayout>
  );
}