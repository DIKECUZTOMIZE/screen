import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../page/Home";
import Shop from "../page/Shop";
import About from "../page/About";
import MainLayout from "../layout/MainLayout";
import CartPage from "../page/cartPage";

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "/shop",
          element: <Shop />,
        },
        {
          path:"/cart",
          element:<CartPage/>
        },
        {
          path: "/about",
          element: <About />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
