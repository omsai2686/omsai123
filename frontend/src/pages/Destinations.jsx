import { motion } from "framer-motion"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

import canadaImage from "../assets/canada.jpg"
import ukImage from "../assets/uk.jpg"
import australiaImage from "../assets/australia.jpg"
import usaImage from "../assets/usa.jpg"

function Destinations() {

  const destinations = [

    {
      country: "Canada",
      emoji: "🇨🇦",
      image: canadaImage,
      path: "/canada"
    },

    {
      country: "United Kingdom",
      emoji: "🇬🇧",
      image: ukImage,
      path: "/uk"
    },

    {
      country: "Australia",
      emoji: "🇦🇺",
      image: australiaImage,
      path: "/australia"
    },

    {
      country: "USA",
      emoji: "🇺🇸",
      image: usaImage,
      path: "/usa"
    }

  ]

  return (

    <div className="min-h-screen bg-[#F3F0EB]">

      <Navbar />

      <div className="px-8 md:px-16 pt-32 pb-20">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut"
          }}
          className="text-center"
        >

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.15
            }}
            className="text-[#0077B6] font-semibold"
          >
            EXPLORE UNIVERSITIES
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.25
            }}
            className="text-5xl font-bold text-[#03045E] mt-6"
          >
            Discover Global Study Destinations
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.4
            }}
            className="text-[#555B66] mt-6 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            Explore countries, universities,
            tuition fees, courses and global
            opportunities for your future.
          </motion.p>

        </motion.div>


        {/* Cards */}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.18,
                delayChildren: 0.5
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-20"
        >

          {destinations.map((item, index) => (

            <motion.div
              key={index}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 60,
                  scale: 0.96
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1
                }
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut"
              }}
              whileHover={{
                y: -8,
                scale: 1.015
              }}
              whileTap={{
                scale: 0.98
              }}
              className="
                relative
                min-h-[430px]
                rounded-[32px]
                overflow-hidden
                shadow-lg
                group
              "
            >

              {/* Background Image */}

              <img
                src={item.image}
                alt={item.country}
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                  transition
                  duration-700
                  group-hover:scale-110
                "
              />


              {/* Dark Overlay */}

              <div
                className="
                  absolute
                  inset-0
                  bg-black/10
                  group-hover:bg-black/5
                  transition
                  duration-500
                "
              ></div>


              {/* Card Content */}

              <div className="relative z-10 p-10 h-full flex flex-col justify-end">

                {/* Country */}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.15
                  }}
                  className="mb-50"
                >

                  <motion.div
                    whileHover={{
                      scale: 1.15,
                      rotate: 5
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300
                    }}
                    className="text-5xl mb-4 w-fit"
                  >
                    {item.emoji}
                  </motion.div>

                  <h2 className="text-4xl font-bold text-white">
                    {item.country}
                  </h2>

                </motion.div>


                {/* Button */}

                <motion.div
                  whileHover={{
                    scale: 1.05
                  }}
                  whileTap={{
                    scale: 0.95
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300
                  }}
                  className="w-fit"
                >

                  <Link
                    to={item.path}
                    className="
                      inline-block
                      bg-[#0077B6]
                      text-white
                      px-8
                      py-4
                      rounded-2xl
                      hover:bg-[#005F8A]
                      transition
                      w-fit
                    "
                  >
                    Explore Universities
                  </Link>

                </motion.div>

              </div>

            </motion.div>

          ))}

        </motion.div>

      </div>

    </div>
  )
}

export default Destinations