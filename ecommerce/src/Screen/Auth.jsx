import React from 'react'
import Login from '../Components/Login'
import Register from '../Components/Register'
import { Outlet } from 'react-router'

const Auth = () => {
  return (
    <div className='bg-gray-500 h-100 w-full'>
          <Outlet/>
    </div>
  )
}

export default Auth