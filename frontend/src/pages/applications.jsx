import { Link } from "react-router-dom"
import { motion } from "framer-motion"

function Applications() {

  const resources = [

    {
      icon: "🎯",
      title: "IELTS Preparation",
      description:
        "Prepare for your IELTS exam with useful tips, exam structure, and score improvement guidance.",
      color: "bg-blue-50",
      iconColor: "text-blue-600",
      path: "/resources/ielts"
    },

    {
      icon: "📝",
      title: "SOP Guidelines",
      description:
        "Learn how to create a strong Statement of Purpose and avoid common writing mistakes.",
      color: "bg-purple-50",
      iconColor: "text-purple-600",
      path: "/resources/sop"
    },

    {
      icon: "🏠",
      title: "Accommodation Guide",
      description:
        "Explore different accommodation options and learn how to plan your student housing.",
      color: "bg-pink-50",
      iconColor: "text-pink-600",
      path: "/resources/accommodations"
    },

    {
      icon: "💼",
      title: "Part-Time Work Guide",
      description:
        "Learn about student work opportunities and how to balance part-time work with your studies.",
      color: "bg-indigo-50",
      iconColor: "text-indigo-600",
      path: "/resources/part-time-work"
    }

  ]

  return (

    <div className="min-h-screen bg-[#F3F0EB] px-12 py-14">

      {/* ================= HEADER ================= */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >

        <p className="text-[#0077B6] font-bold tracking-widest text-sm">
          STUDY ABROAD RESOURCES
        </p>

        <h1 className="text-5xl font-extrabold text-[#03045E] mt-4">
          Your Resource Hub
        </h1>

        <p className="text-gray-600 text-lg mt-5 max-w-2xl leading-relaxed">
          Everything you need to prepare, plan and move
          confidently through your study abroad journey.
        </p>

      </motion.div>


      {/* ================= RESOURCE STATS ================= */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="
          max-w-6xl
          mx-auto
          mt-10
          bg-[#03045E]
          rounded-[32px]
          px-10
          py-7
          flex
          items-center
          justify-between
          text-white
        "
      >

        <div>

          <p className="text-[#00B4D8] text-sm font-bold tracking-wide">
            GLOBALYN RESOURCE CENTRE
          </p>

          <h2 className="text-2xl font-bold mt-2">
            Prepare smarter. Go further.
          </h2>

        </div>


        <div className="flex items-center gap-12">

          <div className="text-center">

            <p className="text-3xl font-extrabold">
              04
            </p>

            <p className="text-blue-200 text-sm mt-1">
              Guides
            </p>

          </div>


          <div className="h-12 w-px bg-white/20" />


          <div className="text-center">

            <p className="text-3xl font-extrabold">
              01
            </p>

            <p className="text-blue-200 text-sm mt-1">
              Journey
            </p>

          </div>

        </div>

      </motion.div>


      {/* ================= SECTION TITLE ================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="max-w-6xl mx-auto mt-14"
      >

        <p className="text-[#00B4D8] font-bold text-sm tracking-wide">
          EXPLORE GUIDES
        </p>

        <h2 className="text-3xl font-bold text-[#03045E] mt-2">
          Resources for every step
        </h2>

        <p className="text-gray-500 mt-2">
          From test preparation to settling into your new country.
        </p>

      </motion.div>


      {/* ================= RESOURCE CARDS ================= */}

      <div className="max-w-6xl mx-auto grid grid-cols-2 gap-7 mt-8">

        {resources.map((resource, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.3 + index * 0.1
            }}
            whileHover={{
              y: -8
            }}
            className="
              bg-white
              rounded-[32px]
              p-8
              border
              border-gray-100
              shadow-sm
              hover:shadow-xl
              transition-shadow
              duration-300
              relative
              overflow-hidden
            "
          >

            {/* Decorative Circle */}

            <div
              className="
                absolute
                -right-12
                -top-12
                w-32
                h-32
                rounded-full
                bg-[#F3F0EB]
                opacity-70
              "
            />


            {/* Icon */}

            <motion.div
              whileHover={{
                scale: 1.08,
                rotate: 3
              }}
              className={`
                relative
                w-16
                h-16
                ${resource.color}
                rounded-2xl
                flex
                items-center
                justify-center
                text-4xl
                shadow-sm
              `}
            >
              {resource.icon}
            </motion.div>


            {/* Number */}

            <p className="text-gray-300 font-bold text-sm mt-7">
              GUIDE 0{index + 1}
            </p>


            {/* Title */}

            <h2 className="text-2xl font-bold text-[#03045E] mt-2">
              {resource.title}
            </h2>


            {/* Description */}

            <p className="text-gray-600 mt-4 leading-relaxed">
              {resource.description}
            </p>


            {/* Bottom */}

            <div className="mt-7">

              {resource.path ? (

                <Link
                  to={resource.path}
                  className={`
                    inline-flex
                    items-center
                    gap-2
                    ${resource.iconColor}
                    font-bold
                    group
                  `}
                >

                  Read Guide

                  <span className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-2
                  ">
                    →
                  </span>

                </Link>

              ) : (

                <span
                  className={`
                    inline-flex
                    items-center
                    gap-2
                    ${resource.iconColor}
                    font-bold
                    opacity-70
                  `}
                >
                  Coming Soon
                  <span>→</span>
                </span>

              )}

            </div>

          </motion.div>

        ))}

      </div>

{/* ================= BOTTOM CTA ================= */}

      
      
</div>
)
}
      
      
  

export default Applications