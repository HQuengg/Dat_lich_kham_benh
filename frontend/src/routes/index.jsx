import { createBrowserRouter, Navigate } from "react-router";

import { Login } from "../pages/auth/Login";       
import { Register } from "../pages/auth/Register"; 
import { ForgotPassword } from "../pages/auth/ForgotPassword"; 
import { ResetPassword } from "../pages/auth/ResetPassword"; 
import { VerifyOTP } from "../pages/auth/VerifyOTP";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/forgotpassword",
    element: <ForgotPassword />,
  },
  {
    path: "/resetpassword",
    element: <ResetPassword />,
  },
  {
    path: "/verifyotp",
    element: <VerifyOTP />,
  },
]);