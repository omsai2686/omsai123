import { useState } from "react"
import { motion } from "framer-motion"

function Profile() {

  const user = JSON.parse(
    localStorage.getItem("globalynUser")
  )

  const profilePhoto = user?.profilePhoto

  const [name, setName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")
  const [cgpa, setCgpa] = useState(user?.cgpa || "")
  const [ieltsScore, setIeltsScore] = useState(user?.ieltsScore || "")
  const [preferredCountry, setPreferredCountry] = useState(
    user?.preferredCountry || "Canada"
  )
  const [preferredIntake, setPreferredIntake] = useState(
    user?.preferredIntake || "Fall 2027"
  )
  const [careerGoals, setCareerGoals] = useState(
    user?.careerGoals || ""
  )

  const [selectedPhoto, setSelectedPhoto] = useState(null)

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
        "http://localhost:5000/update-profile-photo",
        {
          method: "POST",
          body: formData
        }
      )

      const data = await response.json()

      if (response.ok) {

        const updatedUser = {
          ...user,
          profilePhoto: data.profilePhoto
        }

        localStorage.setItem(
          "globalynUser",
          JSON.stringify(updatedUser)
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
        "http://localhost:5000/update-profile",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            email,
            name,
            cgpa,
            ieltsScore,
            preferredCountry,
            preferredIntake,
            careerGoals

          })
        }
      )

      const data = await response.json()

      if (response.ok) {

        const updatedUser = {

          ...user,
          name,
          email,
          cgpa,
          ieltsScore,
          preferredCountry,
          preferredIntake,
          careerGoals

        }

        localStorage.setItem(
          "globalynUser",
          JSON.stringify(updatedUser)
        )

        alert("Profile Saved Successfully")

      } else {

        alert(data.error)

      }

    } catch (error) {

      console.log(error)

      alert("Server Error")

    }

  }

  return (

    <div className="min-h-screen bg-[#F3F0EB] px-12 py-14">

      {/* ================= PAGE HEADER ================= */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >

        <p className="text-[#0077B6] font-bold tracking-widest text-sm">
          STUDENT PROFILE
        </p>

        <h1 className="text-5xl font-extrabold text-[#03045E] mt-4">
          Your Academic Journey
        </h1>

        <p className="text-gray-600 text-lg mt-5 max-w-2xl leading-relaxed">
          Keep your academic details, study preferences and
          career goals updated to get better recommendations
          from Globalyn.
        </p>

      </motion.div>


      {/* ================= PROFILE HEADER CARD ================= */}

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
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
                encodeURIComponent(name || "Student") +
                "&background=03045E&color=ffffff&size=200"
              }
              alt="Profile"
              className="
                w-32
                h-32
                rounded-full
                object-cover
                border-4
                border-[#CAF0F8]
                shadow-lg
              "
            />

            <div className="
              absolute
              bottom-1
              right-1
              w-7
              h-7
              bg-green-500
              rounded-full
              border-4
              border-white
            " />

          </div>


          <div>

            <p className="text-gray-500 text-sm font-semibold tracking-wide">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold text-[#03045E] mt-1">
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
            htmlFor="profileUpload"
            className="
              inline-block
              bg-[#0077B6]
              text-white
              px-6
              py-3
              rounded-xl
              font-semibold
              cursor-pointer
              hover:bg-[#03045E]
              transition
            "
          >
            {profilePhoto
              ? "Change Photo"
              : "Add Profile Photo"}
          </label>

          <input
            type="file"
            id="profileUpload"
            accept="image/*"
            hidden
            onChange={(e) =>
              setSelectedPhoto(e.target.files[0])
            }
          />

          {selectedPhoto && (

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleProfilePhotoUpload}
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


      {/* ================= PERSONAL + ACADEMIC ================= */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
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

          <p className="text-[#00B4D8] font-bold text-sm tracking-wide">
            PERSONAL & ACADEMIC
          </p>

          <h2 className="text-3xl font-bold text-[#03045E] mt-2">
            Build your student profile
          </h2>

          <p className="text-gray-500 mt-2">
            Add accurate information to improve your
            study abroad recommendations.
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
                focus:border-[#0077B6]
                focus:ring-2
                focus:ring-[#CAF0F8]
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
                focus:border-[#0077B6]
                focus:ring-2
                focus:ring-[#CAF0F8]
                transition
              "
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>


          {/* CGPA */}

          <div>

            <label className="font-semibold text-gray-700">
              Current CGPA
            </label>

            <input
              type="text"
              placeholder="e.g. 8.5"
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
                focus:border-[#0077B6]
                focus:ring-2
                focus:ring-[#CAF0F8]
                transition
              "
              value={cgpa}
              onChange={(e) =>
                setCgpa(e.target.value)
              }
            />

          </div>


          {/* IELTS */}

          <div>

            <label className="font-semibold text-gray-700">
              IELTS Score
            </label>

            <input
              type="text"
              placeholder="e.g. 7.5"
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
                focus:border-[#0077B6]
                focus:ring-2
                focus:ring-[#CAF0F8]
                transition
              "
              value={ieltsScore}
              onChange={(e) =>
                setIeltsScore(e.target.value)
              }
            />

          </div>

        </div>

      </motion.div>


      {/* ================= STUDY ABROAD PREFERENCES ================= */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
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

          <p className="text-[#00B4D8] font-bold text-sm tracking-wide">
            STUDY ABROAD
          </p>

          <h2 className="text-3xl font-bold text-[#03045E] mt-2">
            Your preferences
          </h2>

          <p className="text-gray-500 mt-2">
            Tell us where and when you want to study.
          </p>

        </div>


        <div className="grid grid-cols-2 gap-8">

          {/* Country */}

          <div>

            <label className="font-semibold text-gray-700">
              Preferred Country
            </label>

            <select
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
                focus:border-[#0077B6]
                focus:ring-2
                focus:ring-[#CAF0F8]
                transition
              "
              value={preferredCountry}
              onChange={(e) =>
                setPreferredCountry(e.target.value)
              }
            >

              <option value="Canada">
                🇨🇦 Canada
              </option>

              <option value="USA">
                🇺🇸 USA
              </option>

              <option value="UK">
                🇬🇧 United Kingdom
              </option>

              <option value="Australia">
                🇦🇺 Australia
              </option>

            </select>

          </div>


          {/* Intake */}

          <div>

            <label className="font-semibold text-gray-700">
              Preferred Intake
            </label>

            <select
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
                focus:border-[#0077B6]
                focus:ring-2
                focus:ring-[#CAF0F8]
                transition
              "
              value={preferredIntake}
              onChange={(e) =>
                setPreferredIntake(e.target.value)
              }
            >

              <option value="Fall 2027">
                Fall 2027
              </option>

              <option value="Spring 2027">
                Spring 2027
              </option>

            </select>

          </div>

        </div>


        {/* Career Goals */}

        <div className="mt-8">

          <label className="font-semibold text-gray-700">
            Career Goals
          </label>

          <textarea
            rows="5"
            placeholder="Describe your academic and career goals..."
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
              focus:border-[#0077B6]
              focus:ring-2
              focus:ring-[#CAF0F8]
              transition
              resize-none
            "
            value={careerGoals}
            onChange={(e) =>
              setCareerGoals(e.target.value)
            }
          />

        </div>


        {/* Save */}

        <div className="flex justify-end mt-10">

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSaveProfile}
            className="
              bg-[#0077B6]
              text-white
              px-10
              py-4
              rounded-2xl
              font-bold
              shadow-md
              hover:bg-[#03045E]
              transition
            "
          >
            Save Profile →
          </motion.button>

        </div>

      </motion.div>


      {/* ================= PROFILE TIP ================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="
          max-w-6xl
          mx-auto
          mt-8
          mb-10
          bg-[#03045E]
          rounded-[32px]
          p-8
          text-white
          flex
          items-center
          justify-between
        "
      >

        <div>

          <p className="text-[#00B4D8] font-bold text-sm">
            GLOBALYN TIP
          </p>

          <h3 className="text-2xl font-bold mt-2">
            Keep your profile updated.
          </h3>

          <p className="text-blue-100 mt-2">
            Your academic details and preferences help
            Globalyn provide more relevant recommendations.
          </p>

        </div>

        <div className="text-6xl">
          🎯
        </div>

      </motion.div>

    </div>
  )
}

export default Profile