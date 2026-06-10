import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../layout/AuthLayout'
 
import Dashboard from '../layout/Dashboard'
import HomePage from '../../feature/dashboard/ui/pages/HomePage'
import LoginPage from '../../feature/auth/ui/pages/LoginPage'
import RegisterPage from '../../feature/auth/ui/pages/RegisterPage'

const AppRoutes = () => {

 let router= createBrowserRouter(
        [

            {
                    path:'/dashboard',
                    element:<Dashboard/>,
                    children:[
                        {
                            path:'',
                            element:<HomePage/>
                        }
                    ]
            },
            {
                path:'/',
                element:<AuthLayout/>,
                children:[
                    {
                        path:'',
                        element:<LoginPage/>
                    },
                    {
                        path:'register',
                        element:<RegisterPage/>
                    }
                ]
            }
        ]
    )
  return <RouterProvider router={router}/>
}

export default AppRoutes