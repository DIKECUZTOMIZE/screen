import React from 'react'
import { RouterProvider } from 'react-router'
import { createBrowserRouter } from 'react-router'
import Home from '../Home'
import About from './About'

const AppRounter = () => {

let router= createBrowserRouter([
    {
         path:'/',
         element:<Home/>

    },
     {
         path:'/about',
         element:<About/>
            
    }
])
  return <RouterProvider router={router}/>
}

export default AppRounter