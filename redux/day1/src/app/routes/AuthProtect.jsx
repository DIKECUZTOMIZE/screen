import React from 'react'
import { Navigate, Outlet } from 'react-router'
import { useAuthContext } from '../../shared/hooks/useContextData'

const AuthProtect = () => {
   let {logAdmin} =useAuthContext()
    if(logAdmin){
        return <Navigate to={'/dashboard'}/>
    }
  return  <Outlet/>
}

export default AuthProtect