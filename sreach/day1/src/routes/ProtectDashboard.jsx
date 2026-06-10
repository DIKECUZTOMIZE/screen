import React from 'react'
import { Outlet } from 'react-router'

const ProtectDashboard = () => {
  return (
    <div> 
      <Outlet/>
    </div>
  )
}

export default ProtectDashboard