import { Navigate, useNavigate, Link } from "react-router-dom"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { io } from "socket.io-client"

function MentorDashboard() {
  const navigate = useNavigate()

  const mentor = JSON.parse(
    localStorage.getItem("mentorUser")
  )

  const [requests, setRequests] = useState([])
  const [connectedStudents, setConnectedStudents] = useState([])
  const [activeChats, setActiveChats] = useState(0)

  // =========================================
  // UNREAD MESSAGE NOTIFICATION
  // =========================================

  const [hasUnreadMessages, setHasUnreadMessages] =
    useState(
      localStorage.getItem(
        `mentorUnreadMessages_${mentor?.email}`
      ) === "true"
    )

  // =========================================
  // LOAD DASHBOARD DATA
  // =========================================

  useEffect(() => {
    if (!mentor?.email) return

    // -----------------------------------------
    // LOAD MENTOR REQUESTS
    // -----------------------------------------

    fetch(
      `http://localhost:5000/mentor-requests/${mentor.email}`
    )
      .then((res) => res.json())
      .then((data) => {
        setRequests(
          Array.isArray(data) ? data : []
        )

        console.log(
          "Mentor Requests:",
          data
        )
      })
      .catch((error) => {
        console.error(
          "Error fetching mentor requests:",
          error
        )
      })

    // -----------------------------------------
    // LOAD CONNECTED STUDENTS
    // -----------------------------------------

    fetch(
      `http://localhost:5000/connected-mentor-students/${mentor.email}`
    )
      .then((res) => res.json())
      .then((data) => {
        const students =
          Array.isArray(data) ? data : []

        setConnectedStudents(students)
        setActiveChats(students.length)

        console.log(
          "Connected Students:",
          students
        )
      })
      .catch((error) => {
        console.error(
          "Error fetching connected students:",
          error
        )
      })
  }, [mentor?.email])

  // =========================================
  // REAL-TIME MESSAGE NOTIFICATION
  // =========================================

  useEffect(() => {
    if (!mentor?.email) return

    const socket = io(
      "http://localhost:5000"
    )

    const handleReceiveMessage = (data) => {
      console.log(
        "New message received on Mentor Dashboard:",
        data
      )

      /*
       * If backend sends senderEmail,
       * don't show notification for mentor's
       * own sent messages.
       *
       * If senderEmail is not available,
       * notification will still work.
       */

      if (
        data?.senderEmail &&
        data.senderEmail === mentor.email
      ) {
        return
      }

      // ---------------------------------------
      // SHOW BLUE DOT
      // ---------------------------------------

      setHasUnreadMessages(true)

      localStorage.setItem(
        `mentorUnreadMessages_${mentor.email}`,
        "true"
      )
    }

    socket.on(
      "receive_message",
      handleReceiveMessage
    )

    return () => {
      socket.off(
        "receive_message",
        handleReceiveMessage
      )

      socket.disconnect()
    }
  }, [mentor?.email])

  // =========================================
  // AUTH
  // =========================================

  if (!mentor) {
    return (
      <Navigate
        to="/MentorLogin"
        replace
      />
    )
  }

  // =========================================
  // LOGOUT
  // =========================================

  const handleLogout = () => {
    localStorage.removeItem("mentorUser")

    localStorage.removeItem(
      `mentorUnreadMessages_${mentor.email}`
    )

    navigate("/MentorLogin")
  }

  // =========================================
  // OPEN MESSAGES
  // =========================================

  const handleMessagesClick = () => {
    /*
     * Clear the main Messages notification
     * as soon as mentor opens Messages.
     *
     * Individual unread student dots will be
     * handled inside MentorInbox.
     */

    setHasUnreadMessages(false)

    localStorage.removeItem(
      `mentorUnreadMessages_${mentor.email}`
    )
  }

  // =========================================
  // ANIMATION VARIANTS
  // =========================================

  const sidebarVariants = {
    hidden: {
      x: -80,
      opacity: 0,
    },

    visible: {
      x: 0,
      opacity: 1,

      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const headerVariants = {
    hidden: {
      opacity: 0,
      y: -30,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const cardsContainer = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.96,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: 0.45,
        ease: "easeOut",
      },
    },
  }

  // =========================================
  // UI
  // =========================================

  return (
    <div className="min-h-screen bg-[#EFF6FF] flex">

      {/* =========================================
          SIDEBAR
      ========================================= */}

      <motion.div
        variants={sidebarVariants}
        initial="hidden"
        animate="visible"
        className="
          w-72
          bg-white
          border-r
          border-[#BFDBFE]
          p-7
          shadow-sm
          flex
          flex-col
        "
      >

        {/* LOGO */}

        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
            duration: 0.5,
          }}
          className="mb-10"
        >
          <p className="text-sm font-semibold tracking-widest text-[#3B82F6]">
            ABROADBUDDY
          </p>

          <h1 className="text-3xl font-bold text-[#1E3A8A] mt-1">
            Mentor Panel
          </h1>
        </motion.div>


        {/* DASHBOARD */}

        <motion.button
          whileHover={{
            x: 4,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="
            bg-[#DBEAFE]
            text-[#1E3A8A]
            px-5
            py-4
            rounded-2xl
            text-left
            font-semibold
            mb-2
          "
        >
          Dashboard
        </motion.button>


        {/* STUDENT REQUESTS */}

        <motion.div
          whileHover={{
            x: 4,
          }}
          whileTap={{
            scale: 0.98,
          }}
        >
          <Link
            to="/student-requests"
            className="
              px-5
              py-4
              rounded-2xl
              transition
              flex
              items-center
              justify-between
              text-gray-700
              hover:bg-[#EFF6FF]
              hover:text-[#1E3A8A]
            "
          >

            <span>
              Student Requests
            </span>

            {requests.length > 0 && (
              <motion.span
                initial={{
                  scale: 0,
                }}
                animate={{
                  scale: 1,
                }}
                className="
                  bg-[#2563EB]
                  text-white
                  text-xs
                  min-w-6
                  h-6
                  px-2
                  rounded-full
                  flex
                  items-center
                  justify-center
                  font-bold
                "
              >
                {requests.length}
              </motion.span>
            )}

          </Link>
        </motion.div>


        {/* =========================================
            MESSAGES
            INSTAGRAM-STYLE BLUE DOT
        ========================================= */}

        <motion.div
          whileHover={{
            x: 4,
          }}
          whileTap={{
            scale: 0.98,
          }}
        >
          <Link
            to="/mentor-inbox"
            onClick={handleMessagesClick}
            className="
              px-5
              py-4
              rounded-2xl
              transition
              text-gray-700
              hover:bg-[#EFF6FF]
              hover:text-[#1E3A8A]
              flex
              items-center
              justify-between
            "
          >

            <span>
              Messages
            </span>

            {/* BLUE UNREAD DOT */}

            {hasUnreadMessages && (
              <motion.span
                initial={{
                  scale: 0,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 15,
                }}
                className="
                  w-3
                  h-3
                  bg-[#2563EB]
                  rounded-full
                  flex-shrink-0
                "
              />
            )}

          </Link>
        </motion.div>


        {/* PROFILE */}

        <motion.div
          whileHover={{
            x: 4,
          }}
          whileTap={{
            scale: 0.98,
          }}
        >
          <Link
            to="/MentorProfile"
            className="
              px-5
              py-4
              rounded-2xl
              transition
              text-gray-700
              hover:bg-[#EFF6FF]
              hover:text-[#1E3A8A]
              block
            "
          >
            Profile
          </Link>
        </motion.div>


        {/* LOGOUT */}

        <motion.button
          onClick={handleLogout}
          whileHover={{
            scale: 1.02,
            x: 3,
          }}
          whileTap={{
            scale: 0.97,
          }}
          className="
            mt-2
            bg-red-50
            text-red-600
            px-5
            py-4
            rounded-2xl
            font-semibold
            hover:bg-red-100
            transition
            text-left
          "
        >
          Logout
        </motion.button>

      </motion.div>


      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        className="
          flex-1
          p-8
          md:p-12
          overflow-y-auto
        "
      >

        {/* =========================================
            HEADER
        ========================================= */}

        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
        >

          <p className="text-[#3B82F6] font-semibold tracking-widest text-sm">
            MENTOR DASHBOARD
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mt-2">
            Welcome, {mentor.name} 👋
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Manage your mentorship activities and
            student connections.
          </p>

        </motion.div>


        {/* =========================================
            STAT CARDS
        ========================================= */}

        <motion.div
          variants={cardsContainer}
          initial="hidden"
          animate="visible"
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-6
            mt-10
          "
        >

          {/* CONNECTED STUDENTS */}

          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              bg-white
              border
              border-[#BFDBFE]
              p-7
              rounded-3xl
              shadow-sm
              hover:shadow-lg
              transition-shadow
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Connected Students
                </p>

                <h2 className="text-5xl font-bold mt-4 text-[#2563EB]">
                  {connectedStudents.length}
                </h2>

              </div>

              <motion.div
                whileHover={{
                  rotate: 8,
                  scale: 1.1,
                }}
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#DBEAFE]
                  flex
                  items-center
                  justify-center
                  text-2xl
                "
              >
                🎓
              </motion.div>

            </div>

          </motion.div>


          {/* PENDING REQUESTS */}

          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              bg-white
              border
              border-[#BFDBFE]
              p-7
              rounded-3xl
              shadow-sm
              hover:shadow-lg
              transition-shadow
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Pending Requests
                </p>

                <h2 className="text-5xl font-bold mt-4 text-orange-500">
                  {requests.length}
                </h2>

              </div>

              <motion.div
                whileHover={{
                  rotate: -8,
                  scale: 1.1,
                }}
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-orange-50
                  flex
                  items-center
                  justify-center
                  text-2xl
                "
              >
                📩
              </motion.div>

            </div>

          </motion.div>


          {/* ACTIVE CHATS */}

          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              bg-white
              border
              border-[#BFDBFE]
              p-7
              rounded-3xl
              shadow-sm
              hover:shadow-lg
              transition-shadow
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Active Chats
                </p>

                <h2 className="text-5xl font-bold mt-4 text-green-500">
                  {activeChats}
                </h2>

              </div>

              <motion.div
                whileHover={{
                  rotate: 8,
                  scale: 1.1,
                }}
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-green-50
                  flex
                  items-center
                  justify-center
                  text-2xl
                "
              >
                💬
              </motion.div>

            </div>

          </motion.div>

        </motion.div>


        {/* =========================================
            QUICK ACTIONS
        ========================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.55,
            duration: 0.5,
          }}
          className="mt-10"
        >

          <h2 className="text-2xl font-bold text-[#1E3A8A]">
            Quick Actions
          </h2>

          <div className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-5
            mt-5
          ">

            {/* REQUESTS */}

            <motion.div
              whileHover={{
                y: -5,
                scale: 1.01,
              }}
              whileTap={{
                scale: 0.98,
              }}
            >

              <Link
                to="/student-requests"
                className="
                  bg-white
                  border
                  border-[#BFDBFE]
                  p-6
                  rounded-3xl
                  shadow-sm
                  hover:shadow-lg
                  transition
                  group
                  block
                "
              >

                <div className="flex items-center gap-4">

                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-[#DBEAFE]
                      flex
                      items-center
                      justify-center
                      text-2xl
                    "
                  >
                    📩
                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-[#1E3A8A]">
                      Student Requests
                    </h3>

                    <p className="text-gray-500 mt-1">
                      Review and manage connection requests.
                    </p>

                  </div>

                </div>

              </Link>

            </motion.div>


            {/* MESSAGES */}

            <motion.div
              whileHover={{
                y: -5,
                scale: 1.01,
              }}
              whileTap={{
                scale: 0.98,
              }}
            >

              <Link
                to="/mentor-inbox"
                onClick={handleMessagesClick}
                className="
                  bg-white
                  border
                  border-[#BFDBFE]
                  p-6
                  rounded-3xl
                  shadow-sm
                  hover:shadow-lg
                  transition
                  group
                  block
                "
              >

                <div className="flex items-center gap-4">

                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-green-50
                      flex
                      items-center
                      justify-center
                      text-2xl
                    "
                  >
                    💬
                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-[#1E3A8A]">
                      Open Messages
                    </h3>

                    <p className="text-gray-500 mt-1">
                      Chat with your connected students.
                    </p>

                  </div>

                </div>

              </Link>

            </motion.div>

          </div>

        </motion.div>


        {/* =========================================
            MENTOR PROFILE
        ========================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.7,
            duration: 0.55,
          }}
          className="
            bg-white
            border
            border-[#BFDBFE]
            p-8
            md:p-10
            rounded-3xl
            shadow-sm
            mt-10
          "
        >

          <div className="
            flex
            items-center
            justify-between
            flex-wrap
            gap-4
          ">

            <div>

              <p className="text-[#3B82F6] font-semibold text-sm tracking-wider">
                YOUR INFORMATION
              </p>

              <h2 className="text-3xl font-bold text-[#1E3A8A] mt-1">
                Mentor Profile
              </h2>

            </div>

            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.96,
              }}
            >

              <Link
                to="/MentorProfile"
                className="
                  px-5
                  py-3
                  rounded-2xl
                  bg-[#EFF6FF]
                  text-[#2563EB]
                  font-semibold
                  hover:bg-[#DBEAFE]
                  transition
                  block
                "
              >
                View Profile
              </Link>

            </motion.div>

          </div>


          {/* PROFILE DETAILS */}

          <div className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-6
            mt-8
          ">

            {/* UNIVERSITY */}

            <motion.div
              whileHover={{
                y: -3,
              }}
              className="
                bg-[#F8FAFC]
                p-5
                rounded-2xl
                border
                border-gray-100
              "
            >

              <p className="text-gray-400 text-sm">
                University
              </p>

              <p className="font-semibold text-gray-800 mt-1">
                {mentor.university || "Not provided"}
              </p>

            </motion.div>


            {/* COUNTRY */}

            <motion.div
              whileHover={{
                y: -3,
              }}
              className="
                bg-[#F8FAFC]
                p-5
                rounded-2xl
                border
                border-gray-100
              "
            >

              <p className="text-gray-400 text-sm">
                Country
              </p>

              <p className="font-semibold text-gray-800 mt-1">
                {mentor.country || "Not provided"}
              </p>

            </motion.div>


            {/* COURSE */}

            <motion.div
              whileHover={{
                y: -3,
              }}
              className="
                bg-[#F8FAFC]
                p-5
                rounded-2xl
                border
                border-gray-100
              "
            >

              <p className="text-gray-400 text-sm">
                Course
              </p>

              <p className="font-semibold text-gray-800 mt-1">
                {mentor.course || "Not provided"}
              </p>

            </motion.div>


            {/* EMAIL */}

            <motion.div
              whileHover={{
                y: -3,
              }}
              className="
                bg-[#F8FAFC]
                p-5
                rounded-2xl
                border
                border-gray-100
              "
            >

              <p className="text-gray-400 text-sm">
                Email
              </p>

              <p className="font-semibold text-gray-800 mt-1 break-all">
                {mentor.email}
              </p>

            </motion.div>

          </div>


          {/* BIO */}

          <motion.div
            whileHover={{
              y: -3,
            }}
            className="
              bg-[#F8FAFC]
              p-5
              rounded-2xl
              border
              border-gray-100
              mt-6
            "
          >

            <p className="text-gray-400 text-sm">
              Bio
            </p>

            <p className="text-gray-700 mt-2 leading-relaxed">
              {mentor.bio || "No bio added yet."}
            </p>

          </motion.div>

        </motion.div>

      </motion.div>

    </div>
  )
}

export default MentorDashboard