import { useState } from "react"
import { motion } from "framer-motion"

function AdmitIQ() {

  const user = JSON.parse(
    localStorage.getItem("globalynUser")
  )

  const [cgpa, setCgpa] =
    useState(user?.cgpa || "")

  const [ieltsScore, setIeltsScore] =
    useState(user?.ieltsScore || "")

  const [preferredCountry, setPreferredCountry] =
    useState(user?.preferredCountry || "")

  const [budget, setBudget] =
    useState("Low")

  const [result, setResult] =
    useState(null)


  // =========================
  // SAVE UNIVERSITY
  // =========================

  const saveUniversity = async (uni) => {

    try {

      const response = await fetch(
        "http://localhost:5000/save-university",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email: user.email,
            university: uni
          })
        }
      )

      const data =
        await response.json()

      const currentUser = JSON.parse(
        localStorage.getItem("globalynUser")
      )

      const universities = JSON.parse(
        currentUser.savedUniversities || "[]"
      )

      universities.push(uni)

      currentUser.savedUniversities =
        JSON.stringify(universities)

      localStorage.setItem(
        "globalynUser",
        JSON.stringify(currentUser)
      )

      alert(data.message)

    } catch (error) {

      console.log(error)

      alert("Error saving university")
    }
  }


  // =========================
  // PREDICT UNIVERSITIES
  // =========================

  const handlePredict = () => {

    // CANADA
    if (preferredCountry === "Canada") {

      if (budget === "Low") {

        setResult({

          safe: [
            "University of Windsor",
            "University of Manitoba"
          ],

          moderate: [
            "York University",
            "University of Calgary"
          ],

          ambitious: [
            "University of British Columbia"
          ]
        })
      }

      else if (budget === "Medium") {

        setResult({

          safe: [
            "Concordia University",
            "Carleton University"
          ],

          moderate: [
            "McMaster University",
            "University of Alberta"
          ],

          ambitious: [
            "University of Toronto"
          ]
        })
      }

      else {

        setResult({

          safe: [
            "Western University",
            "University of Ottawa"
          ],

          moderate: [
            "McGill University",
            "University of Toronto"
          ],

          ambitious: [
            "University of British Columbia"
          ]
        })
      }
    }


    // USA
    else if (preferredCountry === "USA") {

      if (budget === "Low") {

        setResult({

          safe: [
            "Arizona State University",
            "University of Texas Arlington"
          ],

          moderate: [
            "University of Florida",
            "Michigan State University"
          ],

          ambitious: [
            "UCLA"
          ]
        })
      }

      else if (budget === "Medium") {

        setResult({

          safe: [
            "University of Illinois Chicago",
            "SUNY Buffalo"
          ],

          moderate: [
            "Purdue University",
            "University of Wisconsin"
          ],

          ambitious: [
            "New York University"
          ]
        })
      }

      else {

        setResult({

          safe: [
            "Boston University",
            "Northeastern University"
          ],

          moderate: [
            "University of California Berkeley",
            "Cornell University"
          ],

          ambitious: [
            "MIT",
            "Stanford University"
          ]
        })
      }
    }


    // UK
    else if (preferredCountry === "UK") {

      if (budget === "Low") {

        setResult({

          safe: [
            "Coventry University",
            "University of Chester"
          ],

          moderate: [
            "University of Leicester",
            "University of Portsmouth"
          ],

          ambitious: [
            "University of Birmingham"
          ]
        })
      }

      else if (budget === "Medium") {

        setResult({

          safe: [
            "University of Sussex",
            "Oxford Brookes University"
          ],

          moderate: [
            "University of Leeds",
            "University of Nottingham"
          ],

          ambitious: [
            "King's College London"
          ]
        })
      }

      else {

        setResult({

          safe: [
            "University of Southampton",
            "Durham University"
          ],

          moderate: [
            "University of Edinburgh",
            "University of Manchester"
          ],

          ambitious: [
            "Oxford University",
            "Cambridge University"
          ]
        })
      }
    }


    // AUSTRALIA
    else {

      if (budget === "Low") {

        setResult({

          safe: [
            "Griffith University",
            "Deakin University"
          ],

          moderate: [
            "Western Sydney University",
            "University of Tasmania"
          ],

          ambitious: [
            "RMIT University"
          ]
        })
      }

      else if (budget === "Medium") {

        setResult({

          safe: [
            "Curtin University",
            "La Trobe University"
          ],

          moderate: [
            "University of Adelaide",
            "Macquarie University"
          ],

          ambitious: [
            "Monash University"
          ]
        })
      }

      else {

        setResult({

          safe: [
            "Queensland University of Technology",
            "University of Wollongong"
          ],

          moderate: [
            "University of Sydney",
            "UNSW Sydney"
          ],

          ambitious: [
            "University of Melbourne",
            "Australian National University"
          ]
        })
      }
    }
  }


  return (

    <div className="min-h-screen bg-[#F8F5EF] p-6 md:p-10 lg:p-12">

      {/* ================= HEADER ================= */}

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >

        <p className="text-[#0077B6] font-semibold tracking-widest text-sm">
          ADMITIQ
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-4xl md:text-5xl font-bold text-[#03045E] mt-4"
        >
          Find Your Best-Fit University
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-[#555555] mt-5 text-lg max-w-2xl leading-relaxed"
        >
          Get personalized university recommendations.
          based on your academic profile, budget, and preferred destination.
        </motion.p>

      </motion.div>


      {/* ================= FORM ================= */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 0.35
        }}
        className="bg-white p-7 md:p-10 rounded-[32px] shadow-sm border border-[#E8E1D8] mt-12"
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

          {/* CGPA */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >

            <label className="font-semibold text-[#03045E]">
              CGPA
            </label>

            <input
              type="text"
              placeholder="Enter CGPA"
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-[#DDD7CF] bg-[#FCFAF7] outline-none text-[#03045E] focus:border-[#0077B6] focus:ring-2 focus:ring-[#CAF0F8] transition"
              value={cgpa}
              onChange={(e) =>
                setCgpa(e.target.value)
              }
            />

          </motion.div>


          {/* IELTS */}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >

            <label className="font-semibold text-[#03045E]">
              IELTS Score
            </label>

            <input
              type="text"
              placeholder="Enter IELTS Score"
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-[#DDD7CF] bg-[#FCFAF7] outline-none text-[#03045E] focus:border-[#0077B6] focus:ring-2 focus:ring-[#CAF0F8] transition"
              value={ieltsScore}
              onChange={(e) =>
                setIeltsScore(e.target.value)
              }
            />

          </motion.div>


          {/* COUNTRY */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >

            <label className="font-semibold text-[#03045E]">
              Preferred Country
            </label>

            <select
              value={preferredCountry}
              onChange={(e) =>
                setPreferredCountry(e.target.value)
              }
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-[#DDD7CF] bg-[#FCFAF7] outline-none text-[#03045E] focus:border-[#0077B6] focus:ring-2 focus:ring-[#CAF0F8] transition"
            >

              <option>Canada</option>
              <option>USA</option>
              <option>UK</option>
              <option>Australia</option>

            </select>

          </motion.div>


          {/* BUDGET */}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >

            <label className="font-semibold text-[#03045E]">
              Budget
            </label>

            <select
              value={budget}
              onChange={(e) =>
                setBudget(e.target.value)
              }
              className="w-full mt-3 px-5 py-4 rounded-2xl border border-[#DDD7CF] bg-[#FCFAF7] outline-none text-[#03045E] focus:border-[#0077B6] focus:ring-2 focus:ring-[#CAF0F8] transition"
            >

              <option>Low</option>
              <option>Medium</option>
              <option>High</option>

            </select>

          </motion.div>

        </div>


        {/* ================= BUTTON ================= */}

        <motion.button
          onClick={handlePredict}
          whileHover={{
            scale: 1.03,
            boxShadow: "0px 10px 25px rgba(0,119,182,0.25)"
          }}
          whileTap={{
            scale: 0.97
          }}
          transition={{
            type: "spring",
            stiffness: 300
          }}
          className="mt-10 bg-[#03045E] text-white px-8 py-4 rounded-2xl font-semibold shadow-md hover:bg-[#0077B6] transition"
        >
          Predict Universities
        </motion.button>

      </motion.div>


      {/* ================= RESULTS ================= */}

      {result && (

        <motion.div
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
          className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-12"
        >

          {/* ================= SAFE ================= */}

          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 40
              },
              visible: {
                opacity: 1,
                y: 0
              }
            }}
            transition={{
              duration: 0.6
            }}
            whileHover={{
              y: -6
            }}
            className="bg-[#EEF8F3] p-7 rounded-3xl border border-[#CDE8DA] shadow-sm"
          >

            <h2 className="text-2xl font-bold text-[#1E6B45]">
              Safe Universities
            </h2>

            <div className="mt-6 flex flex-col gap-4">

              {result.safe.map((uni, index) => (

                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    x: -15
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  transition={{
                    delay: index * 0.1
                  }}
                  className="flex justify-between items-center gap-3"
                >

                  <p className="text-[#03045E] font-medium">
                    {uni}
                  </p>

                  <motion.button
                    onClick={() =>
                      saveUniversity(uni)
                    }
                    whileHover={{
                      scale: 1.05
                    }}
                    whileTap={{
                      scale: 0.95
                    }}
                    className="bg-[#0077B6] text-white px-3 py-1.5 rounded-lg text-sm font-medium"
                  >
                    Save
                  </motion.button>

                </motion.div>

              ))}

            </div>

          </motion.div>


          {/* ================= MODERATE ================= */}

          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 40
              },
              visible: {
                opacity: 1,
                y: 0
              }
            }}
            transition={{
              duration: 0.6
            }}
            whileHover={{
              y: -6
            }}
            className="bg-[#F8F3E8] p-7 rounded-3xl border border-[#E8DDBF] shadow-sm"
          >

            <h2 className="text-2xl font-bold text-[#8A6A25]">
              Moderate Universities
            </h2>

            <div className="mt-6 flex flex-col gap-4">

              {result.moderate.map((uni, index) => (

                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    x: -15
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  transition={{
                    delay: index * 0.1
                  }}
                  className="flex justify-between items-center gap-3"
                >

                  <p className="text-[#03045E] font-medium">
                    {uni}
                  </p>

                  <motion.button
                    onClick={() =>
                      saveUniversity(uni)
                    }
                    whileHover={{
                      scale: 1.05
                    }}
                    whileTap={{
                      scale: 0.95
                    }}
                    className="bg-[#0077B6] text-white px-3 py-1.5 rounded-lg text-sm font-medium"
                  >
                    Save
                  </motion.button>

                </motion.div>

              ))}

            </div>

          </motion.div>


          {/* ================= AMBITIOUS ================= */}

          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 40
              },
              visible: {
                opacity: 1,
                y: 0
              }
            }}
            transition={{
              duration: 0.6
            }}
            whileHover={{
              y: -6
            }}
            className="bg-[#F5EEEE] p-7 rounded-3xl border border-[#E7D1D1] shadow-sm"
          >

            <h2 className="text-2xl font-bold text-[#7A3030]">
              Ambitious Universities
            </h2>

            <div className="mt-6 flex flex-col gap-4">

              {result.ambitious.map((uni, index) => (

                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    x: -15
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  transition={{
                    delay: index * 0.1
                  }}
                  className="flex justify-between items-center gap-3"
                >

                  <p className="text-[#03045E] font-medium">
                    {uni}
                  </p>

                  <motion.button
                    onClick={() =>
                      saveUniversity(uni)
                    }
                    whileHover={{
                      scale: 1.05
                    }}
                    whileTap={{
                      scale: 0.95
                    }}
                    className="bg-[#0077B6] text-white px-3 py-1.5 rounded-lg text-sm font-medium"
                  >
                    Save
                  </motion.button>

                </motion.div>

              ))}

            </div>

          </motion.div>

        </motion.div>

      )}

    </div>
  )
}

export default AdmitIQ