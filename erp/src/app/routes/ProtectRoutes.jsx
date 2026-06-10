import React from 'react'
import { Navigate, Outlet } from 'react-router'
import { useAuthContext } from '../../shared/hooks/useContextData'

const ProtectRoutes = () => {
    let {loginAdmin}=useAuthContext()

    if(!loginAdmin){
        return <Navigate to={'/'}/>
    }
  return <Outlet/>
}

export default ProtectRoutes