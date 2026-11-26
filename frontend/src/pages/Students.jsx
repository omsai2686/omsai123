import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Sidebar from "../components/Sidebar"

function Students() {

  const user = JSON.parse(
    localStorage.getItem("globalynUser")
  )

  const getInitials = (name) => {
  if (!name) return ""

  const words = name.trim().split(" ")

  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase()
  }

  return (
    words[0].charAt(0) +
    words[words.length - 1].charAt(0)
  ).toUpperCase()
}

  const [connections, setConnections] =
    useState([])

  const [connectedStudents, setConnectedStudents] =
    useState([])

  const [pendingRequests, setPendingRequests] =
    useState([])

  const [students, setStudents] =
    useState([])

  const [selectedStudent, setSelectedStudent] =
    useState(null)


  // =========================================
  // SEND STUDENT REQUEST
  // =========================================

  const sendStudentRequest = async (
    receiverEmail
  ) => {

    const response = await fetch(
      "http://localhost:5000/send-student-request",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json"
        },

        body: JSON.stringify({
          senderEmail:
            user.email,

          senderName:
            user.name,

          receiverEmail
        })
      }
    )

    const data =
      await response.json()

    alert(data.message)
  }


  // =========================================
  // GET ALL STUDENTS
  // =========================================

  useEffect(() => {

    fetch(
      "http://localhost:5000/get-students"
    )

      .then((res) => res.json())

      .then((data) => {

        setStudents(data)

        console.log(data)

      })

  }, [])


  // =========================================
  // GET ACCEPTED CONNECTIONS
  // =========================================

  useEffect(() => {

    fetch(
      `http://localhost:5000/accepted-student-connections/${user.email}`
    )

      .then((res) => res.json())

      .then((data) => {

        setConnections(data)

        console.log(data)

      })

  }, [])


  // =========================================
  // GET PENDING REQUESTS
  // =========================================

  useEffect(() => {

    fetch(
      `http://localhost:5000/student-sent-requests/${user.email}`
    )

      .then((res) => res.json())

      .then((data) => {

        setPendingRequests(data)

      })

  }, [])


  // =========================================
  // GET CONNECTED STUDENTS
  // =========================================

  useEffect(() => {

    fetch(
      `http://localhost:5000/connected-students/${user.email}`
    )

      .then((res) => res.json())

      .then((data) => {

        setConnectedStudents(data)

        console.log(
          "Connected Students:",
          data
        )

      })

  }, [])


  // =========================================
  // ANIMATION VARIANTS
  // =========================================

  const containerVariants = {
    hidden: {
      opacity: 0
    },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: 0.12
      }
    }
  }


  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 35,
      scale: 0.96
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }


  return (

    <div className="flex min-h-screen bg-[#EFF6FF]">

      {/* =========================================
          SIDEBAR
      ========================================= */}

      <Sidebar />


      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <motion.div

        initial={{
          opacity: 0
        }}

        animate={{
          opacity: 1
        }}

        transition={{
          duration: 0.6
        }}

        className="
          flex-1
          p-8
          md:p-10
          overflow-hidden
        "
      >


        {/* =========================================
            PAGE HEADER
        ========================================= */}

        <motion.div

          initial={{
            opacity: 0,
            y: -30
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{
            duration: 0.6
          }}

        >

          <p className="
            text-[#3B82F6]
            font-semibold
            tracking-widest
            text-sm
          ">
            ABROADBUDDY
          </p>


          <h1 className="
            text-4xl
            md:text-5xl
            font-bold
            text-[#1E3A8A]
            mt-2
          ">
            Where student journeys come together.
          </h1>


          <p className="
            text-gray-500
            mt-3
            text-lg
          ">
            Connect with students who share
            your study abroad goals.
          </p>

        </motion.div>



        {/* =========================================
            YOUR CONNECTIONS
        ========================================= */}

        <AnimatePresence>

          {connectedStudents.length > 0 && (

            <motion.section

              initial={{
                opacity: 0,
                y: 40
              }}

              animate={{
                opacity: 1,
                y: 0
              }}

              transition={{
                duration: 0.6,
                delay: 0.2
              }}

              className="mt-14"
            >

              <div className="flex items-center gap-3">

                <div className="
                  w-1
                  h-8
                  rounded-full
                  bg-[#2563EB]
                " />

                <h2 className="
                  text-2xl
                  md:text-3xl
                  font-bold
                  text-[#1E3A8A]
                ">
                  Your Connections
                </h2>

              </div>


              <p className="
                text-gray-500
                mt-2
                mb-7
              ">
                Students you are already connected with.
              </p>


              <motion.div

                variants={containerVariants}

                initial="hidden"

                animate="visible"

                className="
                  grid
                  grid-cols-1
                  md:grid-cols-2
                  xl:grid-cols-3
                  gap-7
                "
              >

                {connectedStudents.map(
                  (student) => (

                    <motion.div

                      key={student.email}

                      variants={cardVariants}

                      whileHover={{
                        y: -8,
                        scale: 1.01
                      }}

                      transition={{
                        type: "spring",
                        stiffness: 250,
                        damping: 20
                      }}

                      className="
                        bg-white
                        border
                        border-[#BFDBFE]
                        p-7
                        rounded-3xl
                        shadow-sm
                        hover:shadow-xl
                        transition-shadow
                      "
                    >

                      {/* PROFILE PHOTO */}

                      <motion.div

                        whileHover={{
                          scale: 1.08,
                          rotate: 2
                        }}

                        transition={{
                          type: "spring",
                          stiffness: 250
                        }}

                        className="
                          w-20
                          h-20
                          rounded-full
                          bg-[#1E3A8A]
                          flex
                          items-center
                          justify-center
                          overflow-hidden
                          mb-5
                          ring-4
                          ring-[#EFF6FF]
                        "
                      >

                        {student.profilePhoto ? (

                          <img
                            src={student.profilePhoto}
                            alt={student.name}
                            className="
                              w-full
                              h-full
                              object-cover
                            "
                          />

                        ) : (

                          <span className="text-2xl text-white">
    {getInitials(student.name)}
  </span>

                        )}

                      </motion.div>


                      {/* NAME */}

                      <h2 className="
                        text-2xl
                        font-bold
                        text-[#1E3A8A]
                      ">
                        {student.name}
                      </h2>


                      {/* COUNTRY */}

                      <p className="
                        text-[#3B82F6]
                        mt-2
                        font-medium
                      ">
                        {student.preferredCountry}
                      </p>


                      {/* VIEW PROFILE */}

                      <motion.button

                        whileHover={{
                          scale: 1.02
                        }}

                        whileTap={{
                          scale: 0.97
                        }}

                        onClick={() =>
                          setSelectedStudent(student)
                        }

                        className="
                          mt-6
                          border-2
                          border-[#3B82F6]
                          text-[#2563EB]
                          px-5
                          py-3
                          rounded-2xl
                          w-full
                          font-medium
                          hover:bg-[#EFF6FF]
                          transition
                        "
                      >
                        View Profile
                      </motion.button>

                    </motion.div>

                  )
                )}

              </motion.div>

            </motion.section>

          )}

        </AnimatePresence>



        {/* =========================================
            ALL STUDENTS
        ========================================= */}

        <motion.section

          initial={{
            opacity: 0,
            y: 40
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true,
            amount: 0.15
          }}

          transition={{
            duration: 0.6
          }}

          className="mt-16"
        >

          <div className="flex items-center gap-3">

            <div className="
              w-1
              h-8
              rounded-full
              bg-[#3B82F6]
            " />

            <h2 className="
              text-2xl
              md:text-3xl
              font-bold
              text-[#1E3A8A]
            ">
              All Students
            </h2>

          </div>


          <p className="
            text-gray-500
            mt-2
            mb-8
          ">
            Discover students and build your global network.
          </p>



          {/* STUDENT CARDS */}

          <motion.div

            variants={containerVariants}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: true,
              amount: 0.1
            }}

            className="
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-3
              gap-7
            "
          >

            <AnimatePresence mode="popLayout">

              {students

                .filter((student) => {

                  const alreadyConnected =
                    connectedStudents.some(
                      (connected) =>
                        connected.email ===
                        student.email
                    )

                  return (
                    student.email !== user.email &&
                    !alreadyConnected
                  )

                })

                .map((student) => {

                  const isConnected =
                    connections.some(
                      (connection) =>

                        (
                          connection.senderEmail ===
                          user.email &&

                          connection.receiverEmail ===
                          student.email
                        )

                        ||

                        (
                          connection.receiverEmail ===
                          user.email &&

                          connection.senderEmail ===
                          student.email
                        )
                    )


                  const isPending =
                    pendingRequests.some(
                      (request) =>
                        request.receiverEmail ===
                        student.email
                    )


                  return (

                    <motion.div

                      key={student.email}

                      layout

                      variants={cardVariants}

                      initial="hidden"

                      animate="visible"

                      exit={{
                        opacity: 0,
                        scale: 0.95,
                        y: -15
                      }}

                      whileHover={{
                        y: -8,
                        scale: 1.01
                      }}

                      transition={{
                        duration: 0.4
                      }}

                      className="
                        bg-white
                        border
                        border-[#BFDBFE]
                        p-7
                        rounded-3xl
                        shadow-sm
                        hover:shadow-xl
                        transition-shadow
                      "
                    >


                      {/* =================================
                          PROFILE PHOTO
                      ================================= */}

                      <motion.div

                        whileHover={{
                          scale: 1.08,
                          rotate: 3
                        }}

                        transition={{
                          type: "spring",
                          stiffness: 250
                        }}

                        className="
                          w-20
                          h-20
                          rounded-full
                          bg-[#DBEAFE]
                          flex
                          items-center
                          justify-center
                          overflow-hidden
                          ring-4
                          ring-[#EFF6FF]
                        "
                      >

                        {student.profilePhoto ? (

                          <img
                            src={student.profilePhoto}
                            alt={student.name}
                            className="
                              w-full
                              h-full
                              object-cover
                            "
                          />

                        ) : (

                          <span className="text-2xl font-bold text-[#2563EB]">
    {getInitials(student.name)}
  </span>

                        )}

                      </motion.div>



                      {/* =================================
                          STUDENT INFO
                      ================================= */}

                      <h2 className="
                        text-2xl
                        font-bold
                        text-[#1E3A8A]
                        mt-6
                      ">
                        {student.name}
                      </h2>


                      <p className="
                        text-[#3B82F6]
                        mt-2
                        font-medium
                      ">
                        {student.preferredCountry}
                      </p>


                      <p className="
                        mt-4
                        text-gray-600
                      ">
                        <span className="font-semibold text-[#1E3A8A]">
                          CGPA:
                        </span>{" "}
                        {student.cgpa}
                      </p>



                      {/* =================================
                          VIEW PROFILE
                      ================================= */}

                      <motion.button

                        whileHover={{
                          scale: 1.02
                        }}

                        whileTap={{
                          scale: 0.97
                        }}

                        onClick={() =>
                          setSelectedStudent(student)
                        }

                        className="
                          mt-6
                          border-2
                          border-[#3B82F6]
                          text-[#2563EB]
                          px-5
                          py-3
                          rounded-2xl
                          w-full
                          font-medium
                          hover:bg-[#EFF6FF]
                          transition
                        "
                      >
                        View Profile
                      </motion.button>



                      {/* =================================
                          CONNECTION STATUS
                      ================================= */}

                      {isConnected ? (

                        <motion.button

                          disabled

                          initial={{
                            opacity: 0,
                            scale: 0.9
                          }}

                          animate={{
                            opacity: 1,
                            scale: 1
                          }}

                          className="
                            mt-4
                            bg-[#1E3A8A]
                            text-white
                            px-5
                            py-3
                            rounded-2xl
                            w-full
                            font-medium
                            shadow-sm
                          "
                        >
                          Connected
                        </motion.button>

                      ) : isPending ? (

                        <motion.button

                          disabled

                          initial={{
                            opacity: 0,
                            scale: 0.9
                          }}

                          animate={{
                            opacity: 1,
                            scale: 1
                          }}

                          className="
                            mt-4
                            bg-[#3B82F6]
                            text-white
                            px-5
                            py-3
                            rounded-2xl
                            w-full
                            font-medium
                            shadow-sm
                          "
                        >
                          Request Sent
                        </motion.button>

                      ) : (

                        <motion.button

                          onClick={() =>
                            sendStudentRequest(
                              student.email
                            )
                          }

                          whileHover={{
                            scale: 1.03,
                            boxShadow:
                              "0 10px 25px rgba(37,99,235,0.25)"
                          }}

                          whileTap={{
                            scale: 0.96
                          }}

                          className="
                            mt-4
                            bg-[#2563EB]
                            text-white
                            px-5
                            py-3
                            rounded-2xl
                            w-full
                            font-medium
                            shadow-sm
                            hover:bg-[#1E3A8A]
                            transition-colors
                          "
                        >
                          Connect
                        </motion.button>

                      )}

                    </motion.div>

                  )

                })}

            </AnimatePresence>

          </motion.div>

        </motion.section>

      </motion.div>



      {/* =========================================
          PROFILE MODAL
      ========================================= */}

      <AnimatePresence>

        {selectedStudent && (

          <motion.div

            initial={{
              opacity: 0
            }}

            animate={{
              opacity: 1
            }}

            exit={{
              opacity: 0
            }}

            onClick={() =>
              setSelectedStudent(null)
            }

            className="
              fixed
              inset-0
              bg-[#1E3A8A]/50
              backdrop-blur-sm
              flex
              items-center
              justify-center
              z-50
              p-4
            "
          >

            <motion.div

              initial={{
                opacity: 0,
                scale: 0.85,
                y: 40
              }}

              animate={{
                opacity: 1,
                scale: 1,
                y: 0
              }}

              exit={{
                opacity: 0,
                scale: 0.85,
                y: 30
              }}

              transition={{
                type: "spring",
                stiffness: 250,
                damping: 22
              }}

              onClick={(e) =>
                e.stopPropagation()
              }

              className="
                bg-white
                rounded-3xl
                p-8
                md:p-10
                w-full
                max-w-[650px]
                shadow-2xl
                border
                border-[#BFDBFE]
                max-h-[90vh]
                overflow-y-auto
              "
            >


              {/* =================================
                  MODAL PROFILE PHOTO
              ================================= */}

              <motion.div

                initial={{
                  scale: 0
                }}

                animate={{
                  scale: 1
                }}

                transition={{
                  delay: 0.15,
                  type: "spring",
                  stiffness: 200
                }}

                whileHover={{
                  scale: 1.06
                }}

                className="
                  w-32
                  h-32
                  rounded-full
                  bg-[#DBEAFE]
                  flex
                  items-center
                  justify-center
                  overflow-hidden
                  mx-auto
                  ring-8
                  ring-[#EFF6FF]
                "
              >

                {selectedStudent.profilePhoto ? (

                  <img
                    src={selectedStudent.profilePhoto}
                    alt={selectedStudent.name}
                    className="
                      w-full
                      h-full
                      object-cover
                    "
                  />

                ) : (

                  <span className="text-4xl font-bold text-[#2563EB]">
    {getInitials(selectedStudent.name)}
  </span>
                )}

              </motion.div>



              {/* =================================
                  NAME
              ================================= */}

              <motion.h2

                initial={{
                  opacity: 0,
                  y: 15
                }}

                animate={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  delay: 0.2
                }}

                className="
                  text-3xl
                  md:text-4xl
                  font-bold
                  text-[#1E3A8A]
                  text-center
                  mt-6
                "
              >
                {selectedStudent.name}
              </motion.h2>



              {/* =================================
                  DETAILS
              ================================= */}

              <motion.div

                initial={{
                  opacity: 0,
                  y: 20
                }}

                animate={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  delay: 0.25
                }}

                className="
                  mt-8
                  space-y-5
                  text-lg
                  text-gray-600
                "
              >

                <p>
                  <strong className="text-[#1E3A8A]">
                    Country:
                  </strong>{" "}
                  {selectedStudent.preferredCountry}
                </p>


                <p>
                  <strong className="text-[#1E3A8A]">
                    CGPA:
                  </strong>{" "}
                  {selectedStudent.cgpa}
                </p>


                <p>
                  <strong className="text-[#1E3A8A]">
                    IELTS:
                  </strong>{" "}
                  {selectedStudent.ieltsScore}
                </p>


                <div>

                  <strong className="text-[#1E3A8A]">
                    Bio:
                  </strong>

                  <p className="
                    mt-2
                    text-gray-500
                    leading-relaxed
                  ">
                    {selectedStudent.bio}
                  </p>

                </div>

              </motion.div>



              {/* =================================
                  CLOSE BUTTON
              ================================= */}

              <motion.button

                onClick={() =>
                  setSelectedStudent(null)
                }

                whileHover={{
                  scale: 1.02
                }}

                whileTap={{
                  scale: 0.97
                }}

                className="
                  mt-8
                  w-full
                  bg-[#EFF6FF]
                  text-[#1E3A8A]
                  border
                  border-[#BFDBFE]
                  py-3
                  rounded-2xl
                  font-semibold
                  hover:bg-[#DBEAFE]
                  transition
                "
              >
                Close
              </motion.button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>
  )
}

export default Students