import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

function ScholarHunt() {

  const user = JSON.parse(
    localStorage.getItem("globalynUser")
  )

  console.log(user)

  const [country, setCountry] =
    useState(user?.preferredCountry || "")

  const [educationLevel, setEducationLevel] =
    useState("Masters")

  const [scholarships, setScholarships] =
    useState([])

  const [selectedScholarship, setSelectedScholarship] =
    useState(null)

  const savedScholarships =
    user?.savedScholarships
      ? JSON.parse(user.savedScholarships)
      : []


  // =========================
  // SEARCH FUNCTION
  // =========================

  const handleSearch = () => {

    // CANADA
    if (country === "Canada") {

      if (educationLevel === "Bachelors") {

        setScholarships([
          {
            name: "Lester B. Pearson Scholarship",
            amount: "Fully Funded",
            country: "Canada",
            eligibility: "CGPA 8.5+ and IELTS 7.0+",
            deadline: "15 Jan 2027"
          },
          {
            name: "International Entrance Scholarship",
            amount: "$10,000",
            country: "Canada",
            eligibility: "CGPA 7.5+ and IELTS 6.5+",
            deadline: "30 Nov 2026"
          }
        ])

      }

      else if (educationLevel === "Masters") {

        setScholarships([
          {
            name: "Ontario Graduate Scholarship",
            amount: "$15,000",
            country: "Canada",
            eligibility: "CGPA 8+ and IELTS 6.5+",
            deadline: "15 Dec 2026"
          },
          {
            name: "Vanier Canada Scholarship",
            amount: "Fully Funded",
            country: "Canada",
            eligibility: "CGPA 8.5+ and IELTS 7+",
            deadline: "30 Nov 2026"
          }
        ])

      }

      else {

        setScholarships([
          {
            name: "Vanier Canada Scholarship",
            amount: "$50,000 per year",
            country: "Canada",
            eligibility: "CGPA 8.5+ and Research Proposal Required",
            deadline: "01 Nov 2026"
          },
          {
            name: "Pierre Elliott Trudeau Scholarship",
            amount: "$40,000 per year",
            country: "Canada",
            eligibility: "Excellent Academic Record",
            deadline: "10 Dec 2026"
          }
        ])

      }
    }


    // USA
    else if (country === "USA") {

      if (educationLevel === "Bachelors") {

        setScholarships([
          {
            name: "Global UGRAD Program",
            amount: "Fully Funded",
            country: "USA",
            eligibility: "CGPA 8+ and IELTS 6.5+",
            deadline: "15 Feb 2027"
          },
          {
            name: "Clark Global Scholarship",
            amount: "$25,000",
            country: "USA",
            eligibility: "CGPA 8+ and IELTS 6+",
            deadline: "01 Mar 2027"
          }
        ])

      }

      else if (educationLevel === "Masters") {

        setScholarships([
          {
            name: "Fulbright Scholarship",
            amount: "Fully Funded",
            country: "USA",
            eligibility: "CGPA 8.5+ and IELTS 7+",
            deadline: "31 Oct 2026"
          },
          {
            name: "AAUW Fellowship",
            amount: "$18,000",
            country: "USA",
            eligibility: "CGPA 8+ and IELTS 6.5+",
            deadline: "15 Jan 2027"
          }
        ])

      }

      else {

        setScholarships([
          {
            name: "AAUW International Fellowship",
            amount: "$50,000",
            country: "USA",
            eligibility: "CGPA 8.5+ and Research Experience",
            deadline: "30 Sep 2026"
          },
          {
            name: "Harvard Graduate Fellowship",
            amount: "Fully Funded",
            country: "USA",
            eligibility: "CGPA 9+ and Strong Academic Profile",
            deadline: "01 Dec 2026"
          }
        ])

      }
    }


    // UK
    else if (country === "UK") {

      if (educationLevel === "Bachelors") {

        setScholarships([
          {
            name: "Reach Oxford Scholarship",
            amount: "Fully Funded",
            country: "UK",
            eligibility: "CGPA 8+ and IELTS 6.5+",
            deadline: "31 Jan 2027"
          },
          {
            name: "Gates Cambridge Scholarship",
            amount: "Partial Funding",
            country: "UK",
            eligibility: "CGPA 8.5+ and IELTS 7+",
            deadline: "15 Dec 2026"
          }
        ])

      }

      else if (educationLevel === "Masters") {

        setScholarships([
          {
            name: "Chevening Scholarship",
            amount: "Fully Funded",
            country: "UK",
            eligibility: "CGPA 8+ and IELTS 6.5+",
            deadline: "02 Nov 2026"
          },
          {
            name: "Commonwealth Scholarship",
            amount: "Fully Funded",
            country: "UK",
            eligibility: "CGPA 8+ and IELTS 6.5+",
            deadline: "15 Dec 2026"
          }
        ])

      }

      else {

        setScholarships([
          {
            name: "Commonwealth PhD Scholarship",
            amount: "Fully Funded",
            country: "UK",
            eligibility: "CGPA 8.5+ and Research Proposal",
            deadline: "31 Oct 2026"
          },
          {
            name: "Oxford Clarendon Scholarship",
            amount: "Fully Funded",
            country: "UK",
            eligibility: "CGPA 9+ and Academic Excellence",
            deadline: "01 Dec 2026"
          }
        ])

      }
    }


    // AUSTRALIA
    else {

      if (educationLevel === "Bachelors") {

        setScholarships([
          {
            name: "Destination Australia Scholarship",
            amount: "AUD 15,000",
            country: "Australia",
            eligibility: "CGPA 7.5+ and IELTS 6+",
            deadline: "15 Feb 2027"
          },
          {
            name: "Monash International Scholarship",
            amount: "AUD 10,000",
            country: "Australia",
            eligibility: "CGPA 8+ and IELTS 6.5+",
            deadline: "01 Mar 2027"
          }
        ])

      }

      else if (educationLevel === "Masters") {

        setScholarships([
          {
            name: "Australia Awards Scholarship",
            amount: "Fully Funded",
            country: "Australia",
            eligibility: "CGPA 8+ and IELTS 6.5+",
            deadline: "30 Nov 2026"
          },
          {
            name: "Monash International Scholarship",
            amount: "AUD 10,000",
            country: "Australia",
            eligibility: "CGPA 7.5+ and IELTS 6+",
            deadline: "15 Jan 2027"
          }
        ])

      }

      else {

        setScholarships([
          {
            name: "RTP Scholarship",
            amount: "Fully Funded",
            country: "Australia",
            eligibility: "CGPA 8.5+ and Research Experience",
            deadline: "01 Oct 2026"
          },
          {
            name: "Australian Government Research Scholarship",
            amount: "Fully Funded",
            country: "Australia",
            eligibility: "CGPA 8.5+ and Research Proposal",
            deadline: "15 Nov 2026"
          }
        ])

      }
    }
  }


  // =========================
  // SAVE SCHOLARSHIP
  // =========================

  const handleSaveScholarship = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/save-scholarship",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email: user.email,
            scholarship: selectedScholarship
          })
        }
      )

      const data = await response.json()

      const updatedUser = {
        ...user,
        savedScholarships: JSON.stringify(
          data.scholarships
        )
      }

      localStorage.setItem(
        "globalynUser",
        JSON.stringify(updatedUser)
      )

      alert(data.message)

    } catch (error) {

      console.log(error)

      alert("Error saving scholarship")
    }
  }


  // =========================
  // UI
  // =========================

  return (

    <div className="min-h-screen bg-[#F7F3ED] p-8 md:p-12">

      {/* ================= HERO ================= */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >

        <motion.p
          className="text-purple-600 font-semibold tracking-[0.18em]"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          SCHOLARHUNT
        </motion.p>

        <motion.h1
          className="text-5xl md:text-6xl font-bold text-[#10105C] mt-4"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.15
          }}
        >
          Discover Scholarships
        </motion.h1>

        <motion.p
          className="text-[#4B5563] mt-6 text-lg max-w-2xl leading-8"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.3
          }}
        >
          Find scholarships tailored to your academic profile,
          destination and financial goals.
        </motion.p>

      </motion.div>


      {/* ================= SEARCH BOX ================= */}

      <motion.div
        className="bg-white p-8 md:p-10 rounded-[35px] shadow-sm mt-14 border border-[#EDE7DE]"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 0.35
        }}
        whileHover={{
          boxShadow: "0 20px 45px rgba(16,16,92,0.08)"
        }}
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* COUNTRY */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >

            <label className="block mb-2 font-medium text-gray-700">
              Select Country
            </label>

            <select
              value={country}
              onChange={(e) =>
                setCountry(e.target.value)
              }
              className="w-full px-5 py-4 rounded-2xl border border-gray-200 outline-none bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
            >

              <option>Canada</option>
              <option>USA</option>
              <option>UK</option>
              <option>Australia</option>

            </select>

          </motion.div>


          {/* EDUCATION */}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >

            <label className="block mb-2 font-medium text-gray-700">
              Education Level
            </label>

            <select
              value={educationLevel}
              onChange={(e) =>
                setEducationLevel(e.target.value)
              }
              className="w-full px-5 py-4 rounded-2xl border border-gray-200 outline-none bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
            >

              <option>Bachelors</option>
              <option>Masters</option>
              <option>PhD</option>

            </select>

          </motion.div>

        </div>


        {/* SEARCH BUTTON */}

        <motion.button
          onClick={handleSearch}
          className="mt-8 bg-purple-600 text-white px-8 py-4 rounded-2xl shadow-md"
          whileHover={{
            scale: 1.04,
            boxShadow: "0 10px 25px rgba(124,58,237,0.25)"
          }}
          whileTap={{
            scale: 0.96
          }}
          transition={{
            type: "spring",
            stiffness: 300
          }}
        >
          Search Scholarships
        </motion.button>

      </motion.div>


      {/* ================= RESULTS ================= */}

      <AnimatePresence mode="wait">

        {scholarships.length > 0 && (

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14"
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

            {scholarships.map((item, index) => (

              <motion.div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-sm border border-[#EDE7DE]"
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 35
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.55
                    }
                  }
                }}
                whileHover={{
                  y: -8,
                  scale: 1.015,
                  boxShadow:
                    "0 20px 45px rgba(16,16,92,0.10)"
                }}
                transition={{
                  type: "spring",
                  stiffness: 250
                }}
              >

                <div className="flex items-start justify-between gap-4">

                  <h2 className="text-2xl font-bold text-[#10105C]">
                    {item.name}
                  </h2>

                  <motion.span
                    className="bg-purple-100 text-purple-700 px-4 py-2 rounded-xl text-sm whitespace-nowrap"
                    whileHover={{
                      scale: 1.05
                    }}
                  >
                    {item.country}
                  </motion.span>

                </div>


                <p className="text-gray-600 mt-6">
                  Scholarship Amount
                </p>

                <h3 className="text-3xl font-bold text-gray-900 mt-2">
                  {item.amount}
                </h3>


                <motion.button
                  onClick={() =>
                    setSelectedScholarship(item)
                  }
                  className="mt-8 bg-[#10105C] text-white px-6 py-3 rounded-2xl"
                  whileHover={{
                    scale: 1.04
                  }}
                  whileTap={{
                    scale: 0.96
                  }}
                >
                  View Details
                </motion.button>

              </motion.div>

            ))}

          </motion.div>

        )}

      </AnimatePresence>


      {/* ================= MODAL ================= */}

      <AnimatePresence>

        {selectedScholarship && (

          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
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
              setSelectedScholarship(null)
            }
          >

            <motion.div
              className="bg-white p-8 rounded-3xl w-full max-w-[500px] shadow-2xl"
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
                duration: 0.3
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <motion.h2
                className="text-3xl font-bold text-[#10105C]"
                initial={{
                  opacity: 0,
                  y: 15
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: 0.1
                }}
              >
                {selectedScholarship.name}
              </motion.h2>


              <p className="mt-4 text-gray-700">
                <strong>Country:</strong>{" "}
                {selectedScholarship.country}
              </p>

              <p className="mt-2 text-gray-700">
                <strong>Amount:</strong>{" "}
                {selectedScholarship.amount}
              </p>

              <p className="mt-2 text-gray-700">
                <strong>Eligibility:</strong>{" "}
                {selectedScholarship.eligibility}
              </p>

              <p className="mt-2 text-gray-700">
                <strong>Deadline:</strong>{" "}
                {selectedScholarship.deadline}
              </p>


              {/* SAVE */}

              {savedScholarships.some(
                (scholarship) =>
                  scholarship.name ===
                  selectedScholarship.name
              ) ? (

                <motion.button
                  className="mt-5 bg-green-500 text-white px-6 py-3 rounded-2xl"
                  disabled
                  initial={{
                    opacity: 0,
                    scale: 0.9
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1
                  }}
                >
                  Saved ✅
                </motion.button>

              ) : (

                <motion.button
                  onClick={handleSaveScholarship}
                  className="mt-5 bg-purple-600 text-white px-6 py-3 rounded-2xl"
                  whileHover={{
                    scale: 1.04
                  }}
                  whileTap={{
                    scale: 0.96
                  }}
                >
                  Save Scholarship
                </motion.button>

              )}


              {/* CLOSE */}

              <motion.button
                onClick={() =>
                  setSelectedScholarship(null)
                }
                className="mt-6 ml-2 bg-gray-300 text-gray-800 px-6 py-3 rounded-xl"
                whileHover={{
                  scale: 1.04
                }}
                whileTap={{
                  scale: 0.96
                }}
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

export default ScholarHunt