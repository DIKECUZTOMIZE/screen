import React from 'react'
import { Navigate, Outlet } from 'react-router'
import { useAuthContext } from '../../shared/hooks/useContextData'

const PublicRoutes = () => {
  let  {loginAdmin} =useAuthContext()
  if(loginAdmin){
    return <Navigate to={'/dashboard'}/>
  }
 
  return (
    <div>PublicRoutes
        <Outlet/>
    </div>
  )
}

export default PublicRoutes