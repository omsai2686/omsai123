import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"

function MentorSignup() {

  const navigate = useNavigate()

  const [mentor, setMentor] = useState({
    name: "",
    email: "",
    password: "",
    university: "",
    country: "",
    course: "",
    bio: "",
    profilePhoto: null
  })

  const handleChange = (e) => {

    setMentor({
      ...mentor,
      [e.target.name]: e.target.value
    })

  }

  const handlePhotoChange = (e) => {

    setMentor({
      ...mentor,
      profilePhoto: e.target.files[0]
    })

  }

  const handleSignup = async (e) => {

    e.preventDefault()

    try {

      const formData = new FormData()

      formData.append("name", mentor.name)
      formData.append("email", mentor.email)
      formData.append("password", mentor.password)
      formData.append("university", mentor.university)
      formData.append("country", mentor.country)
      formData.append("course", mentor.course)
      formData.append("bio", mentor.bio)

      if (mentor.profilePhoto) {
        formData.append(
          "profilePhoto",
          mentor.profilePhoto
        )
      }

      const response = await fetch(
        "http://localhost:5000/mentor-signup",
        {
          method: "POST",
          body: formData
        }
      )

      const data = await response.json()

      if (response.ok) {

        alert(data.message)

        navigate("/MentorLogin")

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
      y: 45,
      scale: 0.97
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.65,
        ease: "easeOut"
      }
    }
  }

  const formVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.25
      }
    }
  }

  const inputVariants = {
    hidden: {
      opacity: 0,
      y: 15
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }

  return (

    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-blue-50 flex items-center justify-center px-6 py-12"
    >

      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover={{
          y: -4,
          boxShadow: "0 25px 50px rgba(3, 4, 94, 0.15)"
        }}
        className="bg-white p-12 rounded-[40px] shadow-xl w-full max-w-2xl"
      >

        {/* Heading */}

        <motion.h1
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.15
          }}
          className="text-5xl font-bold text-blue-600 text-center"
        >
          Mentor Signup
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 0.5,
            delay: 0.3
          }}
          className="text-gray-500 text-center mt-4"
        >
          Join Globalyn as a mentor and guide students worldwide.
        </motion.p>

        {/* Form */}

        <motion.form
          onSubmit={handleSignup}
          variants={formVariants}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-col gap-6"
        >

          {/* Full Name */}

          <motion.input
            variants={inputVariants}
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            whileFocus={{
              scale: 1.01,
              borderColor: "#03045E",
              boxShadow: "0 0 0 3px rgba(3, 4, 94, 0.08)"
            }}
            className="border border-gray-200 p-5 rounded-2xl outline-none transition"
            required
          />

          {/* Email */}

          <motion.input
            variants={inputVariants}
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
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
            name="password"
            placeholder="Password"
            onChange={handleChange}
            whileFocus={{
              scale: 1.01,
              borderColor: "#03045E",
              boxShadow: "0 0 0 3px rgba(3, 4, 94, 0.08)"
            }}
            className="border border-gray-200 p-5 rounded-2xl outline-none transition"
            required
          />

          {/* University */}

          <motion.input
            variants={inputVariants}
            type="text"
            name="university"
            placeholder="University"
            onChange={handleChange}
            whileFocus={{
              scale: 1.01,
              borderColor: "#03045E",
              boxShadow: "0 0 0 3px rgba(3, 4, 94, 0.08)"
            }}
            className="border border-gray-200 p-5 rounded-2xl outline-none transition"
            required
          />

          {/* Country */}

          <motion.input
            variants={inputVariants}
            type="text"
            name="country"
            placeholder="Country"
            onChange={handleChange}
            whileFocus={{
              scale: 1.01,
              borderColor: "#03045E",
              boxShadow: "0 0 0 3px rgba(3, 4, 94, 0.08)"
            }}
            className="border border-gray-200 p-5 rounded-2xl outline-none transition"
            required
          />

          {/* Course */}

          <motion.input
            variants={inputVariants}
            type="text"
            name="course"
            placeholder="Course"
            onChange={handleChange}
            whileFocus={{
              scale: 1.01,
              borderColor: "#03045E",
              boxShadow: "0 0 0 3px rgba(3, 4, 94, 0.08)"
            }}
            className="border border-gray-200 p-5 rounded-2xl outline-none transition"
            required
          />

          {/* Bio */}

          <motion.textarea
            variants={inputVariants}
            name="bio"
            placeholder="Short Bio"
            onChange={handleChange}
            whileFocus={{
              scale: 1.01,
              borderColor: "#03045E",
              boxShadow: "0 0 0 3px rgba(3, 4, 94, 0.08)"
            }}
            className="border border-gray-200 p-5 rounded-2xl outline-none h-32 resize-none transition"
            required
          />

          {/* Profile Photo */}

          <motion.div
            variants={inputVariants}
            className="space-y-2"
          >

            <label className="block font-medium text-[#03045E]">
              Profile Photo
            </label>

            <motion.input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              whileHover={{
                borderColor: "#03045E"
              }}
              className="border border-gray-200 p-4 rounded-2xl w-full cursor-pointer transition"
            />

          </motion.div>

          {/* Create Account Button */}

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
            Create Mentor Account
          </motion.button>

        </motion.form>

        {/* Login */}

        <motion.p
          initial={{
            opacity: 0,
            y: 15
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.9
          }}
          className="text-center mt-8 text-gray-500"
        >

          Already have an account?{" "}

          <Link
            to="/MentorLogin"
            className="text-blue-600 font-medium hover:text-[#03045E] transition"
          >
            Login
          </Link>

        </motion.p>

      </motion.div>

    </motion.div>
  )
}

export default MentorSignup