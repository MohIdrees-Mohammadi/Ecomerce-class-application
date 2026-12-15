import { api } from '../config/api'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Auth = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState("")

  const handleLogin = async (e) => {
    try {
      setLoading(true)
      e.preventDefault()
      const res = await api.post("auth/login", { email, password })
      
      const { token }  = res.data
      
      if (token) {
        localStorage.setItem("token", token)
        navigate("/dashboard")
      } else {
        setErr(res.data)
      }

    } catch (error) {
      console.log(error)


    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex flex-col items-center justify-center gap-5 h-screen'>
      {
        err && <p className='text-red-500'>{err}</p>
      }
      <input placeholder='email' className='px-2 py-1 rounded outline-none border border-black' type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder='password' className='px-2 py-1 rounded outline-none border border-black' type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button disabled = {loading} className={loading? "cursor-not-allowed bg-gray-300 px-7 py-2 rounded-md font-semibold ": 'bg-primary-color px-7 py-2 rounded-md font-semibold'} onClick={handleLogin}>
        {
          loading ? "wait ...": "Login"
        }
      </button>
    </div>
  )
}

export default Auth