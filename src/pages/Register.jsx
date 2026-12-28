
import React, { useState } from 'react'
import { api } from '../config/api'
import { Link, useNavigate } from 'react-router-dom'

import {
  FaShoppingBag,
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash
} from 'react-icons/fa'

import estoreImage from '../images/login.webp'

const Register = () => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState("")
  const [success, setSuccess] = useState("")

  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()

    setErr("")
    setSuccess("")

    if (password !== confirmPassword) {
      setErr("Passwords do not match.")
      return
    }

    if (!acceptedTerms) {
      setErr("Please accept the Terms and Conditions.")
      return
    }

    try {
      setLoading(true)

      const res = await api.post("auth/register", {
        name,
        email,
        password
      })

      setSuccess(
        res.data?.message || "Account created successfully!"
      )

      // Redirect to login page
      setTimeout(() => {
        navigate("/auth")
      }, 1500)

    } catch (error) {
      console.log(error)

      setErr(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="h-screen w-full flex flex-col md:flex-row bg-[#F5F0E8] overflow-hidden">

      {/* IMAGE */}
      <section className="w-full md:w-[45%] h-full overflow-hidden">
        <img
          src={estoreImage}
          alt="Estore luxury shopping collection"
          className="w-full h-full object-cover"
        />
      </section>

      {/* REGISTER */}
      <section className="w-full md:w-[55%] h-full flex items-center justify-center px-6 py-6 md:px-12 lg:px-20">

        <div className="w-full max-w-sm">

          {/* LOGO */}
          <div className="flex flex-col items-center justify-center gap-2 mb-6">

            <FaShoppingBag className="text-4xl text-[#C5A46D]" />

            <h1 className="text-3xl font-bold tracking-[3px] text-[#252525]">
              ESTORE
            </h1>

          </div>

          {/* HEADING */}
          <div className="text-center mb-6">

            <h2 className="text-3xl font-semibold text-[#252525] mb-2">
              Create Account
            </h2>

            <p className="text-sm text-gray-500">
              Join us and enjoy a better shopping experience.
            </p>

          </div>

          {/* REGISTER FORM */}
          <form onSubmit={handleRegister} className="space-y-3">

            {/* ERROR */}
            {err && (
              <p className="text-red-600 text-sm text-center">
                {err}
              </p>
            )}

            {/* SUCCESS */}
            {success && (
              <p className="text-green-700 text-sm text-center">
                {success}
              </p>
            )}

            {/* FULL NAME */}
            <div className="flex items-center gap-3 bg-[#EAE2D6] rounded-lg px-4 py-3.5">

              <FaUser className="text-gray-500" />

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-transparent outline-none text-[#252525] placeholder:text-gray-500"
              />

            </div>

            {/* EMAIL */}
            <div className="flex items-center gap-3 bg-[#EAE2D6] rounded-lg px-4 py-3.5">

              <FaEnvelope className="text-gray-500" />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent outline-none text-[#252525] placeholder:text-gray-500"
              />

            </div>

            {/* PASSWORD */}
            <div className="flex items-center gap-3 bg-[#EAE2D6] rounded-lg px-4 py-3.5">

              <FaLock className="text-gray-500" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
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

            {/* CONFIRM PASSWORD */}
            <div className="flex items-center gap-3 bg-[#EAE2D6] rounded-lg px-4 py-3.5">

              <FaLock className="text-gray-500" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full bg-transparent outline-none text-[#252525] placeholder:text-gray-500"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-gray-500"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

            {/* TERMS */}
            <div className="flex items-center gap-2 text-sm py-1">

              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="accent-[#252525] w-4 h-4"
              />

              <label className="text-gray-600">
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="text-[#A88750] underline"
                >
                  Terms and Conditions
                </Link>
              </label>

            </div>

            {/* CREATE ACCOUNT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#171717] text-white py-3.5 rounded-lg font-semibold hover:bg-[#333333] transition duration-300 disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Create Account →"}
            </button>

          </form>

          {/* SIGN IN */}
          <p className="text-center text-sm text-gray-600 mt-7">

            Already have an account?{" "}

            <Link
              to="/auth"
              className="font-semibold text-[#A88750] hover:underline"
            >
              Sign In
            </Link>

          </p>

        </div>

      </section>

    </main>
  )
}

export default Register
