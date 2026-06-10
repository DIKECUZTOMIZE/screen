/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter, RouterProvider } from "react-router";
import DashboardLayout from "../layout/DashboardLayout";
import HomePage from "../../features/dashboard/page/HomePage";
import AuthLayout from "../layout/AuthLayout";
import LoginPage from "../../features/auth/page/LoginPage";
import RegisterPage from "../../features/auth/page/RegisterPage";
import AuthProtect from "./AuthProtect";
import DashboardProtect from "./DashboardProtect";
import RegistrationPage from "../../features/employee/page/RegistrationPage";
import EmployeePage from "../../features/employee/page/EmployeePage";

export let router = createBrowserRouter([
  {
    path: "/dashboard",
    element: <DashboardProtect />,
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
                path:'employee',
                element:<EmployeePage/>
          },
          {
            path:'registration',
            element:<RegistrationPage/>
          }
        ],
      },
    ],
  },

  // Auth
  {
    path: "/",
    element: <AuthProtect />,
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

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
