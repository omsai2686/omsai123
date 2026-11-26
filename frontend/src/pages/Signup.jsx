import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Signup() {

  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [preferredCountry, setPreferredCountry] = useState("")
  const [preferredIntake, setPreferredIntake] = useState("")
  const [profilePhoto, setProfilePhoto] = useState(null)

  const handleSignup = async (e) => {

    e.preventDefault()

    try {

      const formData = new FormData()

      formData.append("name", name)
      formData.append("email", email)
      formData.append("password", password)
      formData.append("preferredCountry", preferredCountry)
      formData.append("preferredIntake", preferredIntake)
      formData.append("profilePhoto", profilePhoto)

      const response = await fetch(
        "http://localhost:5000/signup",
        {
          method: "POST",
          body: formData
        }
      )

      const data = await response.json()

      if (response.ok) {

        alert(data.message)
        navigate("/login")

      } else {

        alert(data.error)

      }

    } catch (error) {

      console.log(error)
      alert("Server Error")

    }
  }

  return (

    <div className="min-h-screen bg-[#F3F0EB] flex items-center justify-center px-6 py-12">

      <div className="bg-white w-full max-w-lg p-10 rounded-[40px] shadow-xl border border-gray-200">

        {/* Heading */}

        <div className="text-center">

          <h1 className="text-4xl font-bold text-[#03045E]">
            Globalyn
          </h1>

          <p className="text-[#5B6470] mt-4">
            Begin your global education journey.
          </p>

        </div>


        {/* Form */}

        <form
          onSubmit={handleSignup}
          className="mt-10 flex flex-col gap-6"
        >

          {/* Name */}

          <div>

            <label className="text-[#03045E] font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-gray-200 bg-white text-[#26332B] outline-none focus:border-[#0077B6] focus:ring-2 focus:ring-[#00B4D8]/20 transition"
              required
            />

          </div>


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
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-gray-200 bg-white text-[#26332B] outline-none focus:border-[#0077B6] focus:ring-2 focus:ring-[#00B4D8]/20 transition"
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
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-gray-200 bg-white text-[#26332B] outline-none focus:border-[#0077B6] focus:ring-2 focus:ring-[#00B4D8]/20 transition"
              required
            />

          </div>


          {/* Country */}

          <div>

            <label className="text-[#03045E] font-medium">
              Preferred Country
            </label>

            <select
              value={preferredCountry}
              onChange={(e) => setPreferredCountry(e.target.value)}
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-gray-200 bg-white text-[#26332B] outline-none focus:border-[#0077B6] focus:ring-2 focus:ring-[#00B4D8]/20 transition"
              required
            >

              <option value="">
                Select Country
              </option>

              <option>Canada</option>
              <option>USA</option>
              <option>UK</option>
              <option>Australia</option>

            </select>

          </div>


          {/* Intake */}

          <div>

            <label className="text-[#03045E] font-medium">
              Preferred Intake
            </label>

            <select
              value={preferredIntake}
              onChange={(e) => setPreferredIntake(e.target.value)}
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-gray-200 bg-white text-[#26332B] outline-none focus:border-[#0077B6] focus:ring-2 focus:ring-[#00B4D8]/20 transition"
              required
            >

              <option value="">
                Select Intake
              </option>

              <option>Fall 2027</option>
              <option>Spring 2027</option>

            </select>

          </div>


          {/* Profile Photo */}

          <div>

            <label className="text-[#03045E] font-medium">
              Profile Photo
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setProfilePhoto(e.target.files[0])
              }
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-gray-200 bg-white text-[#5B6470] file:mr-4 file:px-4 file:py-2 file:rounded-xl file:border-0 file:bg-[#0077B6] file:text-white hover:file:bg-[#03045E] transition"
            />

          </div>


          {/* Button */}

          <button
            className="bg-[#0077B6] text-white py-4 rounded-2xl text-lg font-semibold hover:bg-[#03045E] transition shadow-md mt-4"
          >
            Create Account
          </button>

        </form>


        {/* Footer */}

        <p className="text-center text-[#5B6470] mt-8">

          Already have an account?{" "}

          <span
            onClick={() => navigate("/login")}
            className="text-[#0077B6] font-semibold cursor-pointer hover:text-[#00B4D8] transition"
          >
            Login
          </span>

        </p>

      </div>

    </div>
  )
}

export default Signup