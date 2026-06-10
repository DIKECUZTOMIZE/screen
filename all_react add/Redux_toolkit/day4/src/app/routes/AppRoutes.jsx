import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import DashboardLayout from "../layout/DashboardLayout";
import AuthLayout from "../layout/AuthLayout";
import HomePage from "../../feature/dashboard/page/ui/HomePage";

export let AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/dashboard",
      element: <DashboardLayout />,
      children: [
        {
          path: "",
          element: <HomePage />,
        },
      ],
    },
    {
      path: "/",
      element: <AuthLayout />,
    },
  ]);
  return <RouterProvider router={router} />;
};
