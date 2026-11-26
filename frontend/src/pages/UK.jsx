import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"
import ukHero from "../assets/ukhero.jpg"
import oxfordImage from "../assets/oxford.jpg"
import cambridgeImage from "../assets/cambridge.jpg"
import imperialImage from "../assets/imperial.jpg"
import manchesterImage from "../assets/manchester.jpg"

function UK() {

  const universities = [
    {
      name: "University of Oxford",
      location: "Oxford, England",
      courses: "Computer Science, Business, Engineering",
      fees: "£30K – £45K / year",
      image: oxfordImage
    },
    {
      name: "University of Cambridge",
      location: "Cambridge, England",
      courses: "Computer Science, Engineering, Management",
      fees: "£30K – £45K / year",
      image: cambridgeImage
    },
    {
      name: "Imperial College London",
      location: "London, England",
      courses: "Computer Science, AI, Engineering",
      fees: "£35K – £50K / year",
      image: imperialImage
    },
    {
      name: "University of Manchester",
      location: "Manchester, England",
      courses: "Computer Science, Data Science, Business",
      fees: "£25K – £35K / year",
      image: manchesterImage
    }
  ]

  const [selectedUniversity, setSelectedUniversity] = useState(null)

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden text-white px-8 md:px-16 pt-32 pb-70 min-h-[650px] flex items-center">

        {/* UK Hero Image */}

        <img
          src={ukHero}
          alt="Study in the UK"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-6xl mx-auto w-full"
        >

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-semibold tracking-wide text-lg"
          >
            🇬🇧 STUDY IN THE UK
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15
            }}
            className="text-5xl md:text-7xl font-bold mt-6 leading-tight"
          >
            Your Future Starts in the UK.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3
            }}
            className="text-gray-100 text-xl mt-8 max-w-3xl leading-relaxed"
          >
            Explore prestigious universities, globally recognised
            degrees, diverse courses and exciting career opportunities.
          </motion.p>

        </motion.div>

      </section>


      {/* ================= TOP UNIVERSITIES ================= */}

      <section className="px-8 md:px-16 py-24">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-6xl mx-auto"
        >

          <p className="text-blue-600 font-semibold">
            TOP UNIVERSITIES
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-4">
            Study at the UK's leading universities
          </h2>

          <p className="text-gray-600 mt-5 text-lg">
            Discover some of the most popular universities
            among international students.
          </p>


          {/* UNIVERSITY CARDS */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

            {universities.map((university, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.2
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: "easeOut"
                }}
                className="relative h-[360px] rounded-[32px] overflow-hidden shadow-lg group"
              >

                {/* University Image */}

                <img
                  src={university.image}
                  alt={university.name}
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />

                {/* Dark Overlay */}

                <div className="absolute inset-0 bg-black/45 group-hover:bg-black/55 transition duration-300">
                </div>

                {/* Card Content */}

                <div className="relative z-10 h-full p-8 flex flex-col justify-end text-white">

                  {/* Ranking */}

                  <p className="text-blue-200 font-semibold text-lg">
                    #{index + 1}
                  </p>

                  {/* University Name */}

                  <h3 className="text-3xl font-bold mt-2">
                    {university.name}
                  </h3>

                  {/* Location */}

                  <p className="text-gray-200 mt-3 text-lg">
                    📍 {university.location}
                  </p>

                  {/* View Details */}

                  <motion.button
                    onClick={() => setSelectedUniversity(university)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-6 w-fit bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                  >
                    View Details →
                  </motion.button>

                </div>

              </motion.div>

            ))}

          </div>

        </motion.div>

      </section>


      {/* ================= UNIVERSITY DETAILS MODAL ================= */}

      <AnimatePresence>

        {selectedUniversity && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-6"
            onClick={() => setSelectedUniversity(null)}
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 20
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 10
              }}
              transition={{ duration: 0.3 }}
              className="bg-white w-full max-w-lg rounded-[32px] p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >

              {/* Header */}

              <div className="flex justify-between items-start">

                <div>

                  <p className="text-blue-600 font-semibold">
                    UNIVERSITY DETAILS
                  </p>

                  <h2 className="text-3xl font-bold text-gray-900 mt-2">
                    {selectedUniversity.name}
                  </h2>

                </div>

                <button
                  onClick={() => setSelectedUniversity(null)}
                  className="text-gray-500 text-2xl hover:text-gray-900 transition"
                >
                  ✕
                </button>

              </div>


              {/* Location */}

              <div className="mt-8">

                <p className="text-gray-500 text-sm">
                  LOCATION
                </p>

                <p className="text-gray-900 text-lg font-semibold mt-1">
                  📍 {selectedUniversity.location}
                </p>

              </div>


              {/* Courses */}

              <div className="mt-6">

                <p className="text-gray-500 text-sm">
                  POPULAR COURSES
                </p>

                <p className="text-gray-900 text-lg font-semibold mt-1">
                  🎓 {selectedUniversity.courses}
                </p>

              </div>


              {/* Tuition */}

              <div className="mt-6">

                <p className="text-gray-500 text-sm">
                  TUITION FEES
                </p>

                <p className="text-gray-900 text-lg font-semibold mt-1">
                  💰 {selectedUniversity.fees}
                </p>

              </div>


              {/* Close */}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedUniversity(null)}
                className="mt-8 w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold hover:bg-blue-700 transition"
              >
                Close
              </motion.button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>


      

      


      {/* ================= WHY UK ================= */}

      <section className="px-8 md:px-16 py-16 bg-white">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-7xl mx-auto"
        >

          <motion.img
            src="/why-uk.png"
            alt="Why students choose the UK"
            initial={{
              opacity: 0,
              scale: 0.92
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true,
              amount: 0.3
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut"
            }}
            className="w-full h-auto rounded-[32px] shadow-sm"
          />

        </motion.div>

      </section>


      {/* ================= CTA ================= */}

      <section className="px-8 md:px-16 py-24 bg-blue-600 text-white">

        <motion.div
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
            duration: 0.7
          }}
          className="max-w-4xl mx-auto text-center"
        >

          <h2 className="text-4xl md:text-5xl font-bold">
            Want personalized recommendations?
          </h2>

          <p className="text-blue-100 text-lg mt-6">
            Login to Globalyn and use AdmitIQ and ScholarHunt
            to discover universities and scholarships matched
            to your profile.
          </p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >

            <Link
              to="/login"
              className="inline-block mt-8 bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition"
            >
              Login to Explore More
            </Link>

          </motion.div>

        </motion.div>

      </section>

    </div>
  )
}

export default UK