import React from 'react'
import { Outlet } from 'react-router-dom'

const DashboardLayout = () => {
  return (
    <div className='flex gap-10 min-h-screen'>
        <div>sidebar</div>
        <Outlet />
    </div>
  )
}

export default DashboardLayout