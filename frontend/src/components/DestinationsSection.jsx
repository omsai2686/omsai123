import { motion } from "framer-motion"
import { Link } from "react-router-dom"

function DestinationsSection() {

  const countries = [
    {
      name: "USA",
      flag: "/flags/usa.png",
      universities: "150+ Universities",
    },

    {
      name: "Canada",
      flag: "/flags/canada.png",
      universities: "90+ Universities",
    },

    {
      name: "United Kingdom",
      flag: "/flags/uk.png",
      universities: "120+ Universities",
    },
  ]

  return (
    <section className="px-8 md:px-16 py-24 bg-[#F3F0EB]">

      <div className="max-w-7xl mx-auto">

        {/* ================= HEADING ================= */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >

          <p className="text-[#00B4D8] font-bold tracking-wide text-sm">
            STUDY DESTINATIONS
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold text-[#03045E] mt-4 leading-tight">
            Explore your global opportunities.
          </h1>

          <p className="text-gray-600 mt-6 text-lg leading-relaxed max-w-2xl">
            Discover top study destinations, universities,
            scholarships and career opportunities around the world.
          </p>

        </motion.div>


        {/* ================= COUNTRY CARDS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-14">

          {countries.map((country, index) => (

            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{
                y: -6,
                scale: 1.015,
              }}
              className="
                bg-white
                border border-gray-200
                rounded-[26px]
                px-7 py-8
                shadow-sm
                hover:shadow-xl
                transition-shadow
                duration-300
              "
            >

              <div className="flex items-center gap-7">

                {/* FLAG */}

                <div className="
                  w-24
                  h-16
                  rounded-2xl
                  overflow-hidden
                  border
                  border-gray-200
                  shadow-sm
                  flex-shrink-0
                  bg-gray-50
                ">
                  <img
                    src={country.flag}
                    alt={`${country.name} flag`}
                    className="w-full h-full object-cover"
                  />
                </div>


                {/* COUNTRY DETAILS */}

                <div>

                  <h2 className="
                    text-2xl
                    md:text-3xl
                    font-bold
                    text-[#03045E]
                  ">
                    {country.name}
                  </h2>

                  <p className="
                    text-gray-600
                    mt-2
                    text-base
                    md:text-lg
                  ">
                    {country.universities}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>


        {/* ================= VIEW ALL ================= */}

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10"
        >

          <Link
            to="/destinations"
            className="
              inline-flex
              items-center
              text-[#0077B6]
              font-bold
              text-lg
              hover:text-[#00B4D8]
              transition
              group
            "
          >
            View all destinations

            <span className="
              ml-2
              group-hover:translate-x-1
              transition-transform
            ">
              →
            </span>

          </Link>

        </motion.div>

      </div>

    </section>
  )
}

export default DestinationsSection