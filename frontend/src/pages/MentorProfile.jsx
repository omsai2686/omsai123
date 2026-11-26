import { useState } from "react"
import { motion } from "framer-motion"

function MentorProfile() {

  const user = JSON.parse(
    localStorage.getItem("mentorUser")
  )

  const profilePhoto = user?.profilePhoto

  const [name, setName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")
  const [university, setUniversity] = useState(
    user?.university || ""
  )
  const [country, setCountry] = useState(
    user?.country || ""
  )
  const [course, setCourse] = useState(
    user?.course || ""
  )
  const [bio, setBio] = useState(
    user?.bio || ""
  )

  const [selectedPhoto, setSelectedPhoto] =
    useState(null)

  // ================= PROFILE PHOTO =================

  const handleProfilePhotoUpload = async () => {

    if (!selectedPhoto) return

    const formData = new FormData()

    formData.append(
      "profilePhoto",
      selectedPhoto
    )

    formData.append(
      "email",
      email
    )

    try {

      const response = await fetch(
        "http://localhost:5000/update-mentor-profile-photo",
        {
          method: "POST",
          body: formData
        }
      )

      const data = await response.json()

      if (response.ok) {

        const updatedMentor = {
          ...user,
          profilePhoto: data.profilePhoto
        }

        localStorage.setItem(
          "mentorUser",
          JSON.stringify(updatedMentor)
        )

        alert("Profile Photo Updated")

        window.location.reload()

      } else {

        alert(data.error)

      }

    } catch (error) {

      console.log(error)

      alert("Server Error")

    }

  }

  // ================= SAVE PROFILE =================

  const handleSaveProfile = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/update-mentor-profile",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            email,
            name,
            university,
            country,
            course,
            bio

          })
        }
      )

      const data = await response.json()

      if (response.ok) {

        const updatedMentor = {

          ...user,

          name,
          email,
          university,
          country,
          course,
          bio

        }

        localStorage.setItem(
          "mentorUser",
          JSON.stringify(updatedMentor)
        )

        alert(
          "Mentor Profile Saved Successfully"
        )

      } else {

        alert(data.error)

      }

    } catch (error) {

      console.log(error)

      alert("Server Error")

    }

  }

  return (

    <div className="min-h-screen bg-[#EEF4FF] px-12 py-14">

      {/* ================= PAGE HEADER ================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 25
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.6
        }}
        className="max-w-6xl mx-auto"
      >

        <p className="text-[#2563EB] font-bold tracking-widest text-sm">
          MENTOR PROFILE
        </p>

        <h1 className="text-5xl font-extrabold text-[#1E3A8A] mt-4">
          Your Mentor Journey
        </h1>

        <p className="text-gray-600 text-lg mt-5 max-w-2xl leading-relaxed">
          Keep your academic background, expertise and
          mentor information updated to help students
          discover and connect with you.
        </p>

      </motion.div>


      {/* ================= PROFILE HEADER CARD ================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 35
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.7,
          delay: 0.15
        }}
        className="
          max-w-6xl
          mx-auto
          mt-12
          bg-white
          rounded-[36px]
          shadow-sm
          border
          border-gray-100
          p-10
          flex
          items-center
          justify-between
        "
      >

        {/* Profile Info */}

        <div className="flex items-center gap-8">

          <div className="relative">

            <img
              src={
                profilePhoto ||
                "https://ui-avatars.com/api/?name=" +
                encodeURIComponent(
                  name || "Mentor"
                ) +
                "&background=1E3A8A&color=ffffff&size=200"
              }
              alt="Profile"
              className="
                w-32
                h-32
                rounded-full
                object-cover
                border-4
                border-blue-100
                shadow-lg
              "
            />

            {/* Online Dot */}

            <div
              className="
                absolute
                bottom-1
                right-1
                w-7
                h-7
                bg-green-500
                rounded-full
                border-4
                border-white
              "
            />

          </div>


          <div>

            <p className="text-gray-500 text-sm font-semibold tracking-wide">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold text-[#1E3A8A] mt-1">
              {name || "Your Name"}
            </h2>

            <p className="text-gray-500 mt-2">
              {email || "Add your email address"}
            </p>

          </div>

        </div>


        {/* Photo Upload */}

        <div className="text-right">

          <label
            htmlFor="mentorProfileUpload"
            className="
              inline-block
              bg-[#2563EB]
              text-white
              px-6
              py-3
              rounded-xl
              font-semibold
              cursor-pointer
              hover:bg-[#1E3A8A]
              transition
            "
          >
            {profilePhoto
              ? "Change Photo"
              : "Add Profile Photo"}
          </label>

          <input
            type="file"
            id="mentorProfileUpload"
            accept="image/*"
            hidden
            onChange={(e) =>
              setSelectedPhoto(
                e.target.files[0]
              )
            }
          />

          {selectedPhoto && (

            <motion.button
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              onClick={
                handleProfilePhotoUpload
              }
              className="
                block
                mt-3
                ml-auto
                bg-green-600
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
                hover:bg-green-700
                transition
              "
            >
              Upload Photo
            </motion.button>

          )}

        </div>

      </motion.div>


      {/* ================= PERSONAL + PROFESSIONAL ================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.7,
          delay: 0.25
        }}
        className="
          max-w-6xl
          mx-auto
          mt-8
          bg-white
          rounded-[36px]
          shadow-sm
          border
          border-gray-100
          p-10
        "
      >

        <div className="mb-8">

          <p className="text-[#3B82F6] font-bold text-sm tracking-wide">
            PERSONAL & PROFESSIONAL
          </p>

          <h2 className="text-3xl font-bold text-[#1E3A8A] mt-2">
            Build your mentor profile
          </h2>

          <p className="text-gray-500 mt-2">
            Add accurate information so students
            can understand your background and
            expertise.
          </p>

        </div>


        <div className="grid grid-cols-2 gap-8">

          {/* Name */}

          <div>

            <label className="font-semibold text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="
                w-full
                mt-3
                px-5
                py-4
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
                transition
              "
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

          </div>


          {/* Email */}

          <div>

            <label className="font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full
                mt-3
                px-5
                py-4
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
                transition
              "
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>


          {/* University */}

          <div>

            <label className="font-semibold text-gray-700">
              University
            </label>

            <input
              type="text"
              placeholder="Enter your university"
              className="
                w-full
                mt-3
                px-5
                py-4
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
                transition
              "
              value={university}
              onChange={(e) =>
                setUniversity(e.target.value)
              }
            />

          </div>


          {/* Country */}

          <div>

            <label className="font-semibold text-gray-700">
              Country
            </label>

            <input
              type="text"
              placeholder="Enter your country"
              className="
                w-full
                mt-3
                px-5
                py-4
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
                transition
              "
              value={country}
              onChange={(e) =>
                setCountry(e.target.value)
              }
            />

          </div>

        </div>

      </motion.div>


      {/* ================= MENTOR EXPERTISE ================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.7,
          delay: 0.35
        }}
        className="
          max-w-6xl
          mx-auto
          mt-8
          bg-white
          rounded-[36px]
          shadow-sm
          border
          border-gray-100
          p-10
        "
      >

        <div className="mb-8">

          <p className="text-[#3B82F6] font-bold text-sm tracking-wide">
            MENTOR EXPERTISE
          </p>

          <h2 className="text-3xl font-bold text-[#1E3A8A] mt-2">
            Your academic expertise
          </h2>

          <p className="text-gray-500 mt-2">
            Tell students about your course and
            your experience.
          </p>

        </div>


        {/* Course */}

        <div>

          <label className="font-semibold text-gray-700">
            Course / Program
          </label>

          <input
            type="text"
            placeholder="e.g. MSc Computer Science"
            className="
              w-full
              mt-3
              px-5
              py-4
              rounded-2xl
              border
              border-gray-200
              bg-gray-50
              outline-none
              focus:border-blue-500
              focus:ring-2
              focus:ring-blue-100
              transition
            "
            value={course}
            onChange={(e) =>
              setCourse(e.target.value)
            }
          />

        </div>


        {/* Bio */}

        <div className="mt-8">

          <label className="font-semibold text-gray-700">
            Mentor Bio
          </label>

          <textarea
            rows="6"
            placeholder="Tell students about yourself, your university experience and how you can help them..."
            className="
              w-full
              mt-3
              px-5
              py-4
              rounded-2xl
              border
              border-gray-200
              bg-gray-50
              outline-none
              focus:border-blue-500
              focus:ring-2
              focus:ring-blue-100
              transition
              resize-none
            "
            value={bio}
            onChange={(e) =>
              setBio(e.target.value)
            }
          />

        </div>


        {/* Save */}

        <div className="flex justify-end mt-10">

          <motion.button
            whileHover={{
              scale: 1.03
            }}
            whileTap={{
              scale: 0.97
            }}
            onClick={
              handleSaveProfile
            }
            className="
              bg-[#2563EB]
              text-white
              px-10
              py-4
              rounded-2xl
              font-bold
              shadow-md
              hover:bg-[#1E3A8A]
              transition
            "
          >
            Save Profile →
          </motion.button>

        </div>

      </motion.div>


      {/* ================= PROFILE TIP ================= */}

      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          duration: 0.8,
          delay: 0.5
        }}
        className="
          max-w-6xl
          mx-auto
          mt-8
          mb-10
          bg-[#1E3A8A]
          rounded-[32px]
          p-8
          text-white
          flex
          items-center
          justify-between
        "
      >

        <div>

          <p className="text-blue-300 font-bold text-sm">
            GLOBALYN TIP
          </p>

          <h3 className="text-2xl font-bold mt-2">
            Keep your mentor profile updated.
          </h3>

          <p className="text-blue-100 mt-2">
            A complete profile helps students
            find the right mentor for their
            study abroad journey.
          </p>

        </div>

        <div className="text-6xl">
          🎓
        </div>

      </motion.div>

    </div>
  )
}

export default MentorProfile