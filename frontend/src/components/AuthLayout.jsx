export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Column - Image (Đã chuyển qua bên trái) */}
      <div className="hidden lg:block relative w-0 flex-1">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZG9jdG9yJTIwaG9zcGl0YWx8ZW58MXx8fHwxNzgwMzkyNDc5fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Medical professional with patient"
        />
        <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply" />
        {/* Đã cập nhật bg-linear-to-t theo cảnh báo số 3 */}
        <div className="absolute inset-0 bg-linear-to-t from-emerald-900/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Chăm sóc sức khỏe toàn diện</h2>
          <p className="text-emerald-50 text-lg max-w-lg">
            Nền tảng y tế số giúp bạn kết nối với bác sĩ hàng đầu và quản lý hồ sơ sức khỏe một cách an toàn, bảo mật.
          </p>
        </div>
      </div>

      {/* Right Column - Form (Đã chuyển qua bên phải) */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">MediCare</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}