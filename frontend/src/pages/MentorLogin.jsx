import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"

function MentorLogin() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async (e) => {

    e.preventDefault()

    try {

      const response = await fetch(
        "http://localhost:5000/mentor-login",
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
          "mentorUser",
          JSON.stringify(data.mentor)
        )

        navigate("/MentorDashboard")

      } else {

        alert(data.error)

      }

    } catch (error) {

      console.log(error)
      alert("Server Error")

    }
  }

  // -------------------------
  // Animation Variants
  // -------------------------

  const pageVariants = {
    hidden: {
      opacity: 0
    },

    visible: {
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.97
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const inputVariants = {
    hidden: {
      opacity: 0,
      x: -20
    },

    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4
      }
    }
  }

  return (

    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-blue-50 flex items-center justify-center px-6"
    >

      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover={{
          y: -4,
          boxShadow: "0 25px 50px rgba(3, 4, 94, 0.15)"
        }}
        className="bg-white p-12 rounded-[40px] shadow-xl w-full max-w-xl"
      >

        {/* Heading */}

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.15
          }}
          className="text-5xl font-bold text-blue-600 text-center"
        >
          Mentor Login
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.3
          }}
          className="text-gray-500 text-center mt-4"
        >
          Login to manage students and mentorship requests.
        </motion.p>

        {/* Form */}

        <motion.form
          onSubmit={handleLogin}
          className="mt-10 flex flex-col gap-6"
          initial="hidden"
          animate="visible"
          transition={{
            staggerChildren: 0.12
          }}
        >

          {/* Email */}

          <motion.input
            variants={inputVariants}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            whileFocus={{
              scale: 1.01,
              borderColor: "#03045E",
              boxShadow: "0 0 0 3px rgba(3, 4, 94, 0.08)"
            }}
            className="border border-gray-200 p-5 rounded-2xl outline-none transition"
            required
          />

          {/* Password */}

          <motion.input
            variants={inputVariants}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            whileFocus={{
              scale: 1.01,
              borderColor: "#03045E",
              boxShadow: "0 0 0 3px rgba(3, 4, 94, 0.08)"
            }}
            className="border border-gray-200 p-5 rounded-2xl outline-none transition"
            required
          />

          {/* Login Button */}

          <motion.button
            variants={inputVariants}
            type="submit"
            whileHover={{
              scale: 1.02,
              backgroundColor: "#03045E"
            }}
            whileTap={{
              scale: 0.97
            }}
            className="bg-blue-600 text-white py-5 rounded-2xl font-semibold transition"
          >
            Login
          </motion.button>

        </motion.form>

        {/* Signup */}

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.7
          }}
          className="text-center mt-8 text-gray-500"
        >

          Don’t have an account?{" "}

          <Link
            to="/MentorSignup"
            className="text-blue-600 font-medium hover:text-[#03045E] transition"
          >
            Signup
          </Link>

        </motion.p>

      </motion.div>

    </motion.div>
  )
}

export default MentorLogin