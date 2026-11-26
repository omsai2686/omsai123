import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        "http://localhost:5000/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem(
          "globalynUser",
          JSON.stringify(data.user)
        )

        navigate("/dashboard")
      } else {
        alert(data.error)
      }
    } catch (error) {
      console.log(error)
      alert("Server Error")
    }
  }

  return (
    <div className="min-h-screen bg-[#F3F0EB] flex items-center justify-center px-6">

      <div className="bg-white w-full max-w-md p-10 rounded-[40px] shadow-xl border border-[#E5E0DA]">

        {/* Heading */}
        <div className="text-center">

          <h1 className="text-4xl font-bold text-[#03045E]">
            Globalyn
          </h1>

          <p className="text-[#555B66] mt-4">
            Welcome back to your global journey.
          </p>

        </div>


        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="mt-10 flex flex-col gap-6"
        >

          {/* Email */}
          <div>

            <label className="text-[#03045E] font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-[#D9DDE2] bg-white text-[#263238] outline-none focus:border-[#0077B6] focus:ring-2 focus:ring-[#0077B6]/20 transition"
              required
            />

          </div>


          {/* Password */}
          <div>

            <label className="text-[#03045E] font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-[#D9DDE2] bg-white text-[#263238] outline-none focus:border-[#0077B6] focus:ring-2 focus:ring-[#0077B6]/20 transition"
              required
            />

          </div>


          {/* Login Button */}
          <button
            type="submit"
            className="bg-[#0077B6] text-white py-5 rounded-2xl text-lg font-semibold hover:bg-[#005F8F] transition shadow-md mt-2"
          >
            Login
          </button>

        </form>


        {/* Signup */}
        <p className="text-center mt-8 text-[#555B66]">

          Don’t have an account?{" "}

          <Link
            to="/signup"
            className="text-[#00B4D8] font-semibold hover:text-[#0077B6] transition"
          >
            Signup
          </Link>

        </p>


        {/* Back Home */}
        <div className="text-center mt-5">

          <Link
            to="/"
            className="text-sm text-[#555B66] hover:text-[#0077B6] transition"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  )
}

export default Login