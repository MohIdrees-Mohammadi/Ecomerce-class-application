import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const navigate = useNavigate()


    const logout = () => {
        localStorage.removeItem("token")
        navigate("/")
    }
  return (
    <div>
        <h1>Dashboard</h1>

    <button 
    onClick={logout}
    className='bg-red-200 border border-red-300 px-5 py-2 rounded-md text-red-500 font-bold cursor-pointer'>
        Logout
    </button>


    </div>
  )
}

export default Dashboard