import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../layout/AuthLayout";
import LoginPage from "../../features/auth/page/LoginPage";
import RegisterPage from "../../features/auth/page/RegisterPage";
import DashboardLayout from "../layout/DashboardLayout";
import PublicRoutes from "./PublicRoutes";
import ProtectRoutes from "./ProtectRoutes";
import HomePage from "../../features/dashboard/page/HomePage";
 
import Registration from "../../features/employee/page/Registration"
import Employee from "../../features/employee/page/Employee"

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/dashboard",
      element: <ProtectRoutes />,
      children: [
        {
          path: "",
          element: <DashboardLayout />,
          children: [
            {
              path: "",
              element: <HomePage />,
            },
            {
              path: "employee",
              element: <Employee />,
            },
             {
              path: "registration",
              element: <Registration />,
            },
          ],
        },
      ],
    },

    {
      path: "/",
      element: <PublicRoutes />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            { 
              path: "",
              element: <LoginPage />,
            },
            {
              path: "register",
              element: <RegisterPage />,
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
