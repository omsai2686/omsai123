import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

function AbroadBuddy() {

  const user = JSON.parse(
    localStorage.getItem("globalynUser")
  )

  const [countryFilter, setCountryFilter] =
    useState("All")

  const [mentors, setMentors] =
    useState([])

  const [selectedMentor, setSelectedMentor] =
    useState(null)

  const [connectedMentors, setConnectedMentors] =
    useState([])

  const [requests, setRequests] =
    useState([])


  // -----------------------------
  // GET CONNECTED MENTORS
  // -----------------------------

  useEffect(() => {

    fetch(
      `http://localhost:5000/connected-mentors/${user.email}`
    )

      .then((res) => res.json())

      .then((data) => {

        setConnectedMentors(data)

        console.log(data)

      })

  }, [])


  // -----------------------------
  // GET STUDENT REQUESTS
  // -----------------------------

  useEffect(() => {

    fetch(
      `http://localhost:5000/student-requests/${user.email}`
    )

      .then((res) => res.json())

      .then((data) => {

        setRequests(data)

      })

  }, [])


  // -----------------------------
  // GET ALL MENTORS
  // -----------------------------

  useEffect(() => {

    fetch(
      "http://localhost:5000/get-mentors"
    )

      .then((res) => res.json())

      .then((data) => {

        setMentors(data)

        console.log(data)

      })

      .catch((err) =>
        console.log(err)
      )

  }, [])


  // -----------------------------
  // SEND REQUEST
  // -----------------------------

  const sendRequest = async (
    mentorEmail
  ) => {

    const response = await fetch(

      "http://localhost:5000/send-request",

      {

        method: "POST",

        headers: {

          "Content-Type":
            "application/json"

        },

        body: JSON.stringify({

          studentEmail:
            user.email,

          studentName:
            user.name,

          mentorEmail

        })

      }

    )

    const data =
      await response.json()

    alert(data.message)
  }


  return (

    <>

      <div className="min-h-screen bg-[#EEF4FF] p-8 md:p-12">

        {/* ================================= */}
        {/* HEADING */}
        {/* ================================= */}

        <motion.div

          initial={{
            opacity: 0,
            y: 30
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{
            duration: 0.7
          }}

        >

          <p className="text-[#2563EB] font-semibold tracking-wide">

            ABROADBUDDY

          </p>


          <h1 className="text-5xl font-bold text-[#1E3A8A] mt-4">

            Your journey deserves a guide.

          </h1>


          <p className="text-[#2563EB] mt-6 text-lg max-w-2xl">

            Connect with mentors who can help turn your study-abroad plans into reality.

          </p>

        </motion.div>


        {/* ================================= */}
        {/* YOUR MENTORS */}
        {/* ================================= */}

        <AnimatePresence>

          {connectedMentors.length > 0 && (

            <motion.div

              className="mt-16"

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
                amount: 0.2
              }}

              transition={{
                duration: 0.6
              }}

            >

              <h2 className="text-3xl font-bold text-[#1E3A8A]">

                Connected Mentors

              </h2>
              <p className="text-gray-500
                mt-2
                mb-7">

            Mentors you are already connected with

          </p>


              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">

                {connectedMentors.map(
                  (mentor, index) => (

                    <motion.div

                      key={mentor.email}

                      initial={{
                        opacity: 0,
                        y: 30
                      }}

                      whileInView={{
                        opacity: 1,
                        y: 0
                      }}

                      viewport={{
                        once: true
                      }}

                      transition={{
                        duration: 0.5,
                        delay: index * 0.1
                      }}

                      whileHover={{
                        y: -6
                      }}

                      className="
                        bg-white border border-[#BFDBFE]
                        p-8
                        rounded-3xl
                        shadow-sm
                        hover:shadow-xl
                        transition-shadow
                      "

                    >

                      <div className="
  w-20
  h-20
  rounded-full
  bg-[#EFF6FF]
  flex
  items-center
  justify-center
  overflow-hidden
">
  <img
    src={
      mentor.profilePhoto
        ? mentor.profilePhoto.startsWith("http")
          ? mentor.profilePhoto
          : `http://localhost:5000${mentor.profilePhoto}`
        : `https://ui-avatars.com/api/?name=${encodeURIComponent(
            mentor.name || "Mentor"
          )}&background=1E3A8A&color=ffffff&size=200`
    }
    alt={mentor.name || "Mentor"}
    className="w-full h-full object-cover"
  />
</div>


                      <h3 className="
                        text-2xl
                        font-bold
                        text-[#1E3A8A]
                        mt-6
                      ">

                        {mentor.name}

                      </h3>


                      <p className="
                        text-gray-500
                        mt-2
                      ">

                        {mentor.country}

                      </p>


                      <p className="
                        mt-4
                        text-gray-700
                      ">

                        {mentor.university}

                      </p>


                      <motion.button

                        whileHover={{
                          scale: 1.03
                        }}

                        whileTap={{
                          scale: 0.97
                        }}

                        className="
                          mt-6
                          bg-[#2563EB]
                          text-white
                          px-5
                          py-2
                          rounded-xl
                        "

                      >

                        Connected

                      </motion.button>

                    </motion.div>

                  )
                )}

              </div>

            </motion.div>

          )}

        </AnimatePresence>


        {/* ================================= */}
        {/* MENTORS */}
        {/* ================================= */}

        <motion.div

          className="mt-16"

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
            amount: 0.2
          }}

          transition={{
            duration: 0.6
          }}

        >

          <h2 className="
            text-3xl
            font-bold
            text-[#1E3A8A]
          ">

            Mentors

          </h2>

          <p className="
            text-gray-500
            mt-2
            mb-8
          ">
            Discover Mentors and build your global network.
          </p>


          {/* ================================= */}
          {/* FILTER BUTTONS */}
          {/* ================================= */}

          <div className="flex flex-wrap gap-3 mt-6">

            {[
              "All",
              "USA",
              "UK",
              "Canada",
              "Australia"
            ].map((country) => (

              <motion.button

                key={country}

                onClick={() =>
                  setCountryFilter(country)
                }

                whileHover={{
                  y: -2
                }}

                whileTap={{
                  scale: 0.95
                }}

                className={`
                  px-5
                  py-2
                  rounded-xl
                  transition
                  ${
                    countryFilter === country
                      ? "bg-[#2563EB] text-white shadow-md"
                      : "bg-white border border-[#BFDBFE] text-gray-700 hover:bg-[#EFF6FF]"
                  }
                `}

              >

                {country}

              </motion.button>

            ))}

          </div>


          {/* ================================= */}
          {/* MENTOR CARDS */}
          {/* ================================= */}

          <motion.div

            layout

            className="
              grid
              grid-cols-1
              md:grid-cols-3
              gap-8
              mt-10
            "

          >

            <AnimatePresence>

              {mentors

                .filter(
                  (mentor) =>

                    !connectedMentors.some(
                      (connectedMentor) =>
                        connectedMentor.email ===
                        mentor.email
                    )

                )

                .filter(
                  (mentor) =>

                    countryFilter === "All"

                      ? true

                      : mentor.country ===
                        countryFilter

                )

                .map(
                  (mentor, index) => {

                    const request =
                      requests.find(

                        (r) =>

                          r.mentorEmail ===
                          mentor.email

                      )


                    return (

                      <motion.div

                        key={mentor.email}

                        layout

                        initial={{
                          opacity: 0,
                          y: 30,
                          scale: 0.97
                        }}

                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1
                        }}

                        exit={{
                          opacity: 0,
                          y: -20,
                          scale: 0.97
                        }}

                        transition={{
                          duration: 0.4,
                          delay: index * 0.05
                        }}

                        whileHover={{
                          y: -8
                        }}

                        className="
                          bg-white border border-[#BFDBFE]
                          p-8
                          rounded-3xl
                          shadow-sm
                          hover:shadow-xl
                          transition-shadow
                        "

                      >

                        {/* Avatar */}

                        <motion.div
  whileHover={{
    scale: 1.08,
    rotate: 3
  }}
  className="
    w-20
    h-20
    rounded-full
    bg-[#EFF6FF]
    flex
    items-center
    justify-center
    overflow-hidden
  "
>
  <img
    src={
      mentor.profilePhoto
        ? mentor.profilePhoto.startsWith("http")
          ? mentor.profilePhoto
          : `http://localhost:5000${mentor.profilePhoto}`
        : `https://ui-avatars.com/api/?name=${encodeURIComponent(
            mentor.name || "Mentor"
          )}&background=1E3A8A&color=ffffff&size=200`
    }
    alt={mentor.name || "Mentor"}
    className="w-full h-full object-cover"
  />
</motion.div>


                        {/* Name */}

                        <h2 className="
                          text-2xl
                          font-bold
                          text-[#1E3A8A]
                          mt-6
                        ">

                          {mentor.name}

                        </h2>


                        {/* Country */}

                        <p className="
                          text-gray-500
                          mt-2
                        ">

                          {mentor.country}

                        </p>


                        {/* University */}

                        <p className="
                          text-gray-700
                          mt-6
                        ">

                          {mentor.university}

                        </p>


                        {/* View Profile */}

                        <motion.button

                          onClick={() =>
                            setSelectedMentor(
                              mentor
                            )
                          }

                          whileHover={{
                            scale: 1.02
                          }}

                          whileTap={{
                            scale: 0.97
                          }}

                          className="
                            mt-4
                            border
                            border-[#3B82F6]
                            text-[#2563EB]
                            px-6
                            py-3
                            rounded-2xl
                            w-full
                            hover:bg-[#EFF6FF]
                            transition
                          "

                        >

                          View Profile

                        </motion.button>


                        {/* Request Buttons */}

                        {request?.status ===
                        "pending" ? (

                          <motion.button

                            disabled

                            initial={{
                              opacity: 0
                            }}

                            animate={{
                              opacity: 1
                            }}

                            className="
                              mt-8
                              bg-yellow-500
                              text-white
                              px-6
                              py-3
                              rounded-2xl
                              w-full
                            "

                          >

                            Request Sent

                          </motion.button>

                        ) : request?.status ===
                          "accepted" ? (

                          <motion.button

                            disabled

                            className="
                              mt-8
                              bg-emerald-700
                              text-white
                              px-6
                              py-3
                              rounded-2xl
                              w-full
                            "

                          >

                            Connected

                          </motion.button>

                        ) : (

                          <motion.button

                            onClick={() =>
                              sendRequest(
                                mentor.email
                              )
                            }

                            whileHover={{
                              scale: 1.03
                            }}

                            whileTap={{
                              scale: 0.97
                            }}

                            className="
                              mt-8
                              bg-[#2563EB]
                              text-white
                              px-6
                              py-3
                              rounded-2xl
                              w-full
                              hover:bg-[#1E3A8A]
                              transition
                              shadow-sm
                            "

                          >

                            Connect

                          </motion.button>

                        )}

                      </motion.div>

                    )

                  }

                )}

            </AnimatePresence>

          </motion.div>

        </motion.div>

      </div>


      {/* ================================= */}
      {/* PROFILE MODAL */}
      {/* ================================= */}

      <AnimatePresence>

        {selectedMentor && (

          <motion.div

            className="
              fixed
              inset-0
              bg-black/50
              flex
              items-center
              justify-center
              z-50
              p-4
            "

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
              setSelectedMentor(null)
            }

          >

            <motion.div

              initial={{
                opacity: 0,
                scale: 0.9,
                y: 30
              }}

              animate={{
                opacity: 1,
                scale: 1,
                y: 0
              }}

              exit={{
                opacity: 0,
                scale: 0.9,
                y: 20
              }}

              transition={{
                duration: 0.3
              }}

              onClick={(e) =>
                e.stopPropagation()
              }

              className="
                bg-white border border-[#BFDBFE]
                p-8
                rounded-3xl
                w-full
                max-w-[500px]
                shadow-2xl
              "

            >

              {/* Modal Header */}

              <div className="text-center">

                <motion.div
  initial={{
    scale: 0,
    opacity: 0
  }}
  animate={{
    scale: 1,
    opacity: 1
  }}
  transition={{
    delay: 0.15,
    type: "spring"
  }}
  className="
    w-24
    h-24
    rounded-full
    bg-[#EFF6FF]
    mx-auto
    flex
    items-center
    justify-center
    overflow-hidden
    text-3xl
    font-bold
    text-[#1E3A8A]
  "
>
  {selectedMentor.profilePhoto ? (
    <img
      src={
        selectedMentor.profilePhoto.startsWith("http")
          ? selectedMentor.profilePhoto
          : `http://localhost:5000${selectedMentor.profilePhoto}`
      }
      alt={selectedMentor.name || "Mentor"}
      className="w-full h-full object-cover"
    />
  ) : (
    <span>
      {(selectedMentor.name || "Mentor")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("")}
    </span>
  )}
</motion.div>

                <h2 className="
                  text-3xl
                  font-bold
                  text-[#1E3A8A]
                  mt-4
                ">

                  {selectedMentor.name}

                </h2>

              </div>


              {/* Modal Details */}

              <div className="
                mt-8
                space-y-4
                text-gray-700
              ">

                <p>

                  <span className="font-semibold">
                    Country:
                  </span>{" "}

                  {selectedMentor.country}

                </p>


                <p>

                  <span className="font-semibold">
                    University:
                  </span>{" "}

                  {selectedMentor.university}

                </p>


                <p>

                  <span className="font-semibold">
                    Course:
                  </span>{" "}

                  {selectedMentor.course}

                </p>


                <p>

                  <span className="font-semibold">
                    Bio:
                  </span>{" "}

                  {selectedMentor.bio}

                </p>

              </div>


              {/* Close */}

              <motion.button

                onClick={() =>
                  setSelectedMentor(null)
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
                  bg-[#EEF4FF]
                  text-gray-700
                  py-3
                  rounded-2xl
                  hover:bg-gray-200
                  transition
                "

              >

                Close

              </motion.button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </>

  )
}

export default AbroadBuddy