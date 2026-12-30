
import React, { useState } from 'react'
import { api } from '../config/api'
import { useNavigate } from 'react-router-dom'

import {
  FaShoppingBag,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaFacebookF,
  FaApple
} from 'react-icons/fa'

import estoreImage from '../images/login.webp'

const Auth = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const navigate = useNavigate()

  const [agree, setAgree ] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      setErr("")

      const res = await api.post("auth/login", {
        email,
        password
      })

      const { token } = res.data

      if (token) {
        if (agree){
          localStorage.setItem("token", token)
        }

        navigate("/dashboard")
      } else {
        setErr("Login failed. Please try again.")
      }

    } catch (error) {
      console.log(error)
      setErr(
        error.response?.data?.message ||
        "Invalid email or password."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="h-screen w-full flex flex-col md:flex-row bg-[#F5F0E8] overflow-hidden">

<<<<<<< Updated upstream
      {/* IMAGE */}
      <section className="w-full md:w-[45%] h-full overflow-hidden">
        <img
          src={estoreImage}
          alt="Estore luxury shopping collection"
          className="w-full h-full object-cover"
        />
      </section>

      {/* LOGIN */}
      <section className="w-full md:w-[58%] flex items-center justify-center px-6 py-12 md:px-12 lg:px-20">

        <div className="w-full max-w-sm scale-98">
=======
      <div className='relative'>
        <input
          placeholder='password'
          className='px-2 py-1 rounded outline-none border border-black'
          type={showPassword ? "text" : "password"}
          value={password} onChange={(e) => setPassword(e.target.value)} />
          {
            showPassword? (<FaEyeLowVision className='absolute right-3 top-2' onClick={()=> setShowPassword(false)} />):  (<FaEye className='absolute right-3 top-2' onClick={()=> setShowPassword(true )} />)
          }
          
          
      </div>
      
      <input type="checkbox" checked = {agree} onChange={(e) => setAgree(e.target.checked)}/>
      {
        agree ? "Checked": "Not checked"
      }
>>>>>>> Stashed changes

          {/* LOGO */}
          <div className="flex flex-col items-center justify-center gap-2 mb-10">
            <FaShoppingBag className="text-4xl text-[#C5A46D]" />

            <h1 className="text-3xl font-bold tracking-[3px] text-[#252525]">
              ESTORE
            </h1>
          </div>

          {/* HEADING */}
          <div className="text-center mb-9">
            <h2 className="text-4xl font-semibold text-[#252525] mb-3">
              Welcome Back
            </h2>

            <p className="text-gray-500">
              Sign in to continue your shopping journey.
            </p>
          </div>

          {/* LOGIN FORM */}
          <form onSubmit={handleLogin} className="space-y-5">

            {err && (
              <p className="text-red-600 text-sm text-center">
                {err}
              </p>
            )}

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[#252525]">
                Email Address
              </label>

              <div className="flex items-center gap-3 bg-[#EAE2D6] rounded-lg px-4 py-4">
                <FaEnvelope className="text-gray-500" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent outline-none text-[#252525] placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[#252525]">
                Password
              </label>

              <div className="flex items-center gap-3 bg-[#EAE2D6] rounded-lg px-4 py-4">
                <FaLock className="text-gray-500" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-transparent outline-none text-[#252525] placeholder:text-gray-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* REMEMBER AND FORGOT */}
            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-[#252525]"
                />
                Remember me
              </label>

              <button
                type="button"
                className="text-[#A88750] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* SIGN IN */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#171717] text-white py-4 rounded-lg font-semibold hover:bg-[#333333] transition duration-300 disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Sign In"}
            </button>

          </form>

          {/* CONTINUE WITH */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-[#D6CCBE]" />

            <span className="text-sm text-gray-500">
              Or continue with
            </span>

            <div className="flex-1 h-px bg-[#D6CCBE]" />
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex justify-center gap-5">

            <button type="button" className="w-14 h-12 border border-[#D6CCBE] rounded-lg flex items-center justify-center hover:bg-[#EAE2D6]">
              <FaGoogle />
            </button>

            <button type="button" className="w-14 h-12 border border-[#D6CCBE] rounded-lg flex items-center justify-center hover:bg-[#EAE2D6]">
              <FaFacebookF />
            </button>

            <button type="button" className="w-14 h-12 border border-[#D6CCBE] rounded-lg flex items-center justify-center hover:bg-[#EAE2D6]">
              <FaApple />
            </button>

          </div>

          {/* SIGN UP */}
          <p className="text-center text-sm text-gray-600 mt-9">
            Don't have an account?{" "}

            <button
              type="button"
              onClick={() => navigate("/register")}
              className="font-semibold text-[#A88750] hover:underline"
            >
              Sign Up
            </button>
          </p>

        </div>
      </section>
    </main>
  )
}

export default Auth
