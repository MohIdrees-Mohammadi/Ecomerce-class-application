import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const dashboardLinks = [
  {
    href: "/dashboard",
    linkName: "Dashboard"
  },
  {
    href: "/dashboard/products",
    linkName: "Products"
  }
]

const DashboardLayout = () => {
  return (
    <div className='flex gap-10 min-h-screen p-3'>
        <aside className='relative bg-primary-color rounded-3xl w-50 p-3 flex flex-col items-center '>

          <div className='bg-primary-dark w-full flex gap-5 items-center p-3 rounded-2xl'>
            <img className='w-13 rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWvgAHk_ZMi5u8QKjMBWfgfdCKk-XSp2r8kYVQreh6c69tBDWgM245uzM7&s=10" alt="" />
            <span className='font-semibold text-primary-text'>Ali Khan</span>
          </div>

         <nav className='flex flex-col mt-8 gap-1 w-full '>
           {
            dashboardLinks.map((route) => (
              <NavLink className="text-md tracking-wide font-normal hover:bg-primary-dark p-1.5 rounded-md text-center" to={route.href}>{route.linkName}</NavLink>

            ))
          }
         </nav>

          

          <div className='bg-primary-dark w-[92%] absolute bottom-2.5 rounded-2xl py-5' >
            <span>profile</span>
          </div>
        
        </aside>




        
        
        <Outlet />
    </div>
  )
}

export default DashboardLayout