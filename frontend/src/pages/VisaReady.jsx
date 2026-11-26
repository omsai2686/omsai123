import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

function VisaReady() {
  const user = JSON.parse(
    localStorage.getItem("globalynUser")
  )

  const [completedItems, setCompletedItems] =
    useState(
      JSON.parse(
        localStorage.getItem(
          `visaChecklist_${user.email}`
        )
      ) || []
    )

  const checklist = [
    "Passport Verification",
    "Offer Letter Upload",
    "Financial Documents",
    "Visa Application Form",
    "Medical Examination",
    "Interview Preparation"
  ]

  const questions = [
    "Why do you want to study abroad?",
    "Why did you choose this country?",
    "Who will sponsor your education?",
    "What are your future career plans?",
    "Why did you choose this university?"
  ]

  const [currentQuestion, setCurrentQuestion] =
    useState(0)

  const [answer, setAnswer] =
    useState("")

  const [showCoach, setShowCoach] =
    useState(false)

  const toggleItem = (item) => {
    const updatedItems =
      completedItems.includes(item)
        ? completedItems.filter(
            (i) => i !== item
          )
        : [
            ...completedItems,
            item
          ]

    setCompletedItems(updatedItems)

    localStorage.setItem(
      `visaChecklist_${user.email}`,
      JSON.stringify(updatedItems)
    )
  }

  const progress = Math.round(
    (completedItems.length /
      checklist.length) * 100
  )

  const nextQuestion = () => {
    if (
      currentQuestion <
      questions.length - 1
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      )

      setAnswer("")
    } else {
      alert(
        "Interview Practice Completed 🎉"
      )

      setShowCoach(false)
      setCurrentQuestion(0)
      setAnswer("")
    }
  }

  return (
    <>
      <div className="min-h-screen bg-[#f8f5ef] px-6 py-10 md:px-12 md:py-14">

        {/* ================= HERO ================= */}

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
            duration: 0.7,
            ease: "easeOut"
          }}
        >

          <motion.p
            className="text-orange-600 font-semibold tracking-wide"
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.5
            }}
          >
            VISAREADY
          </motion.p>

          <motion.h1
            className="text-5xl md:text-6xl font-bold text-[#17243a] mt-4 leading-tight"
            initial={{
              opacity: 0,
              y: 25
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.7,
              delay: 0.15
            }}
          >
            Visa Preparation Simplified
          </motion.h1>

          <motion.p
            className="text-gray-600 mt-6 text-lg max-w-2xl leading-relaxed"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.7,
              delay: 0.3
            }}
          >
            Organize your visa process with smart
            document tracking, interview guidance
            and application status monitoring.
          </motion.p>

        </motion.div>


        {/* ================= MAIN GRID ================= */}

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-14"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >

          {/* ================= CHECKLIST ================= */}

          <motion.div
            className="lg:col-span-2 bg-white p-8 md:p-10 rounded-[40px] shadow-sm border border-[#eee8dd]"
            variants={{
              hidden: {
                opacity: 0,
                y: 40
              },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.6
                }
              }
            }}
            whileHover={{
              y: -3,
              boxShadow:
                "0 18px 40px rgba(23,36,58,0.08)"
            }}
          >

            <motion.h2
              className="text-3xl font-bold text-[#17243a]"
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                duration: 0.5,
                delay: 0.4
              }}
            >
              Visa Checklist
            </motion.h2>

            <motion.div
              className="mt-10 flex flex-col gap-5"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.35
                  }
                }
              }}
            >

              {checklist.map((item, index) => {

                const completed =
                  completedItems.includes(item)

                return (
                  <motion.div
                    key={index}
                    className="flex items-center justify-between bg-[#faf9f6] p-5 rounded-2xl border border-[#eeeae2]"
                    variants={{
                      hidden: {
                        opacity: 0,
                        x: -25
                      },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.45
                        }
                      }
                    }}
                    whileHover={{
                      x: 5,
                      scale: 1.01
                    }}
                  >

                    <div className="flex items-center gap-4">

                      <motion.div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          completed
                            ? "border-green-500 bg-green-500"
                            : "border-orange-500"
                        }`}
                        animate={{
                          scale: completed
                            ? [1, 1.15, 1]
                            : 1
                        }}
                        transition={{
                          duration: 0.3
                        }}
                      >
                        {completed && (
                          <span className="text-white text-xs">
                            ✓
                          </span>
                        )}
                      </motion.div>

                      <p
                        className={`text-lg ${
                          completed
                            ? "text-black-500"
                            : "text-[#17243a]"
                        }`}
                      >
                        {item}
                      </p>

                    </div>

                    <motion.button
                      onClick={() =>
                        toggleItem(item)
                      }
                      className={`px-4 py-2 rounded-xl ${
                        completed
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                      whileHover={{
                        scale: 1.05
                      }}
                      whileTap={{
                        scale: 0.95
                      }}
                    >
                      {completed
                        ? "Completed"
                        : "Pending"}
                    </motion.button>

                  </motion.div>
                )
              })}

            </motion.div>

          </motion.div>


          {/* ================= RIGHT PANEL ================= */}

          <motion.div
            className="flex flex-col gap-8"
            variants={{
              hidden: {
                opacity: 0,
                y: 40
              },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.6
                }
              }
            }}
          >

            {/* INTERVIEW COACH */}

            <motion.div
              className="bg-orange-500 text-white p-8 rounded-3xl shadow-sm"
              whileHover={{
                y: -5,
                boxShadow:
                  "0 18px 35px rgba(234,88,12,0.20)"
              }}
              transition={{
                duration: 0.25
              }}
            >

              <motion.h2
                className="text-2xl font-bold"
                initial={{
                  opacity: 0,
                  y: 15
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: 0.5
                }}
              >
                Interview Coach
              </motion.h2>

              <p className="mt-6 leading-relaxed text-orange-100">
                Practice common visa interview
                questions and improve your confidence
                with AI guidance.
              </p>

              <motion.button
                onClick={() =>
                  setShowCoach(true)
                }
                className="mt-8 bg-white text-orange-600 px-6 py-3 rounded-2xl font-medium"
                whileHover={{
                  scale: 1.05
                }}
                whileTap={{
                  scale: 0.95
                }}
              >
                Start Practice
              </motion.button>

            </motion.div>


            {/* APPLICATION STATUS */}

            <motion.div
              className="bg-white p-8 rounded-3xl shadow-sm border border-[#eee8dd]"
              whileHover={{
                y: -5,
                boxShadow:
                  "0 18px 35px rgba(23,36,58,0.08)"
              }}
            >

              <h2 className="text-2xl font-bold text-[#17243a]">
                Application Status
              </h2>

              <div className="mt-8">

                <div className="flex justify-between">

                  <p className="text-gray-600">
                    Progress
                  </p>

                  <motion.p
                    className="font-semibold text-[#17243a]"
                    key={progress}
                    initial={{
                      opacity: 0,
                      y: -8
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                  >
                    {progress}%
                  </motion.p>

                </div>

                <div className="w-full h-4 bg-gray-200 rounded-full mt-4 overflow-hidden">

                  <motion.div
                    className="h-4 bg-orange-500 rounded-full"
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: `${progress}%`
                    }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut"
                    }}
                  />

                </div>

              </div>

              <p className="text-gray-500 mt-8 leading-relaxed">
                Your visa preparation is almost complete.
                Schedule your interview slot next.
              </p>

            </motion.div>

          </motion.div>

        </motion.div>

      </div>


      {/* ================= INTERVIEW MODAL ================= */}

      <AnimatePresence>

        {showCoach && (

          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            onMouseDown={() =>
              setShowCoach(false)
            }
          >

            <motion.div
              className="bg-white p-8 md:p-10 rounded-3xl w-full max-w-[600px] shadow-2xl"
              initial={{
                opacity: 0,
                scale: 0.85,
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
                duration: 0.35,
                ease: "easeOut"
              }}
              onMouseDown={(event) =>
                event.stopPropagation()
              }
            >

              <motion.h2
                className="text-2xl font-bold text-[#17243a]"
                key={currentQuestion}
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                transition={{
                  duration: 0.3
                }}
              >
                Visa Interview Practice
              </motion.h2>


              <motion.p
                className="mt-6 text-lg text-gray-700"
                key={`question-${currentQuestion}`}
                initial={{
                  opacity: 0,
                  y: 15
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  duration: 0.35
                }}
              >
                {questions[currentQuestion]}
              </motion.p>


              <motion.textarea
                value={answer}
                onChange={(e) =>
                  setAnswer(e.target.value)
                }
                className="w-full border border-gray-200 rounded-2xl p-4 mt-6 h-32 outline-none focus:border-orange-500 transition"
                placeholder="Type your answer..."
                initial={{
                  opacity: 0,
                  y: 15
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  duration: 0.35,
                  delay: 0.1
                }}
              />


              <div className="flex gap-4 mt-6">

                <motion.button
                  onClick={nextQuestion}
                  className="bg-orange-500 text-white px-6 py-3 rounded-2xl"
                  whileHover={{
                    scale: 1.05
                  }}
                  whileTap={{
                    scale: 0.95
                  }}
                >
                  Next
                </motion.button>

                <motion.button
                  onClick={() =>
                    setShowCoach(false)
                  }
                  className="bg-gray-200 text-gray-700 px-6 py-3 rounded-2xl"
                  whileHover={{
                    scale: 1.05
                  }}
                  whileTap={{
                    scale: 0.95
                  }}
                >
                  Close
                </motion.button>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </>
  )
}

export default VisaReady