import { useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { CheckCircle2, XCircle } from "lucide-react";
import { AuthLayout } from "../../components/AuthLayout";


export function VerifyOTP() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "register"; 
  
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(59);
  const [status, setStatus] = useState("idle");
  const inputRefs = useRef([]);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    if (isNaN(Number(value))) return;
    
    setStatus("idle");
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== "" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      setStatus("idle");
      if (otp[index] === "" && index > 0) {
        inputRefs.current[index - 1]?.focus();
      } else {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pastedData) return;
    
    setStatus("idle");
    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const otpValue = otp.join("");
    
    if (otpValue.length !== 6) {
      setStatus("error");
      return;
    }

    if (otpValue === "123456") {
      setStatus("success");
      setTimeout(() => {
        if (mode === "reset") {
          navigate("/resetpassword"); 
        } else {
          navigate("/login"); 
        }
      }, 1500);
    } else {
      setStatus("error");
    }
  };

  const handleResend = () => {
    if (timer === 0) {
      setTimer(59);
      setOtp(["", "", "", "", "", ""]);
      setStatus("idle");
      inputRefs.current[0]?.focus();
    }
  };

  return (
    <AuthLayout>
      <div>
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Xác thực OTP</h2>
          <p className="mt-2 text-sm text-gray-600">
            Chúng tôi đã gửi mã xác thực gồm 6 chữ số đến email của bạn. Vui lòng kiểm tra và nhập mã bên dưới.
          </p>
        </div>

        <form className="w-full" onSubmit={handleVerify}>
          <div className="flex justify-between gap-2 mb-6" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`w-12 h-14 text-center text-xl font-bold rounded-lg border focus:outline-none focus:ring-2 transition-all ${
                  status === "error" 
                    ? "border-red-300 focus:ring-red-500 text-red-600 bg-red-50" 
                    : status === "success"
                    ? "border-emerald-300 focus:ring-emerald-500 text-emerald-600 bg-emerald-50"
                    : "border-gray-300 focus:ring-emerald-600 focus:border-emerald-600 text-gray-900 bg-white"
                }`}
              />
            ))}
          </div>

          {status === "error" && (
            <div className="flex items-center justify-center gap-1.5 text-red-500 text-sm font-medium mb-4">
              <XCircle size={16} />
              <p>Mã OTP không đúng hoặc đã hết hạn</p>
            </div>
          )}

          {status === "success" && (
            <div className="flex items-center justify-center gap-1.5 text-emerald-600 text-sm font-medium mb-4">
              <CheckCircle2 size={16} />
              <p>Xác thực thành công!</p>
            </div>
          )}

            <button
                type="submit"
                disabled={status === "success"}
                className="flex w-full justify-center rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                Xác minh tài khoản
            </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-gray-500">Chưa nhận được mã? </span>
          <button
            type="button"
            onClick={handleResend}
            disabled={timer > 0}
            className={`font-semibold ${
              timer > 0 
                ? "text-gray-400 cursor-not-allowed" 
                : "text-emerald-600 hover:text-emerald-500"
            }`}
          >
            {timer > 0 ? `Gửi lại mã sau ${timer}s` : "Gửi lại mã"}
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}