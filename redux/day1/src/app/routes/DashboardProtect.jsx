import React from 'react'
import { Navigate, Outlet } from 'react-router'
import { useAuthContext } from '../../shared/hooks/useContextData'

const DashboardProtect = () => {
  let {logAdmin}=useAuthContext()
    if(!logAdmin){
        return <Navigate to={'/'}/>
    }
  return  <Outlet/>
}

export default DashboardProtect