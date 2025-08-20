import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import LoginPage from "../pages/Auth/LoginPage";
import SignupPage from "../pages/Auth/SignupPage";

import { signupAction, loginAction } from "../actions/authActions";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <LoginPage />,
        action: loginAction,
        handle: { title: "Log In to Your Account" },
      },
      {
        path: "register",
        element: <SignupPage />,
        action: signupAction,
        handle: { title: "Create a New Account" },
      },
    ],
  },
]);

export default router;
