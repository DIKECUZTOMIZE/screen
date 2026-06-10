import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import ProtectDashboard from "./ProtectDashboard";
import MainLayout from "../layout/MainLayout";
import Home from "../screen/Home";
import About from "../screen/About";

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/dashboard",
      element: <ProtectDashboard />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "",
              element: <Home />,
            },
            {
              path: "about",
              element: <About />,
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
