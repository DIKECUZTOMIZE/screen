import React from 'react'
import { useNavigate } from 'react-router'

const Login = () => {
 let navigate=   useNavigate()
  return (
    <div className='h-700 w-full bg-red '>
        <h1 className='text-white'>Login Page</h1>
        <p >Don't have account <span className='text-blue-900' onClick={()=>navigate('/auth/register')}>register</span></p>
    </div>
  )
}

export default Login