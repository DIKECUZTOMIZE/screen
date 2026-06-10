import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../screen/Home";
import React from "react";
import Form from "../screen/Form";
import Statistics from "../screen/Statistics";
import Customers from "../screen/Customers";
import Folders from "../screen/Folders";
import RegisterForm from "../nested/RegisterForm";
import Loging from "../nested/Loging";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/dashboard",
      element: <MainLayout />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "form",
          element: <Form />,
          children:[
            {
              path:'',
              element:<RegisterForm/>
            },
            {
              path:'login',
              element:<Loging/>
            }
          ]
        },
        {
          path: "statistics",
          element: <Statistics />,
        },
        {
          path:"customers",
          element:<Customers/>
        },
        {
          path:'folders',
          element:<Folders/>
        }
      ],
    },
  ]);

  return <RouterProvider  router={router}/>;
};

export default AppRoutes;
