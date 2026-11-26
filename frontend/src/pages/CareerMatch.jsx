import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

function CareerMatch() {

  const questions = [
    {
      title: "What are you most interested in?",
      subtitle: "Choose the field that excites you the most.",
      key: "interest",
      options: [
        { value: "technology", label: "Technology & Coding", emoji: "💻" },
        { value: "design", label: "Design & Creativity", emoji: "🎨" },
        { value: "business", label: "Business & Management", emoji: "📈" },
        { value: "data", label: "Data & Analytics", emoji: "📊" },
        { value: "engineering", label: "Engineering", emoji: "⚙️" },
        { value: "media", label: "Media & Communication", emoji: "🎥" }
      ]
    },

    {
      title: "What is your strongest skill?",
      subtitle: "Pick the skill that describes you best.",
      key: "strength",
      options: [
        { value: "problem-solving", label: "Problem Solving", emoji: "🧩" },
        { value: "creativity", label: "Creativity", emoji: "✨" },
        { value: "communication", label: "Communication", emoji: "🗣️" },
        { value: "leadership", label: "Leadership", emoji: "👑" },
        { value: "analytical", label: "Analytical Thinking", emoji: "🔍" },
        { value: "technical", label: "Technical Skills", emoji: "🛠️" }
      ]
    },

    {
      title: "What is your main career goal?",
      subtitle: "Tell us what you want from your future career.",
      key: "goal",
      options: [
        { value: "high-paying", label: "High-Paying Career", emoji: "💰" },
        { value: "abroad", label: "Work Abroad", emoji: "🌎" },
        { value: "creative", label: "Creative Career", emoji: "🎨" },
        { value: "stable", label: "Stable Career", emoji: "🏢" },
        { value: "entrepreneur", label: "Start My Own Business", emoji: "🚀" },
        { value: "impact", label: "Make an Impact", emoji: "🌱" }
      ]
    },

    {
      title: "Where would you like to study?",
      subtitle: "Choose your preferred study destination.",
      key: "country",
      options: [
        { value: "canada", label: "Canada", emoji: "🇨🇦" },
        { value: "uk", label: "United Kingdom", emoji: "🇬🇧" },
        { value: "australia", label: "Australia", emoji: "🇦🇺" },
        { value: "usa", label: "USA", emoji: "🇺🇸" },
        { value: "india", label: "India", emoji: "🇮🇳" },
        { value: "anywhere", label: "Anywhere", emoji: "🌍" }
      ]
    },

    {
      title: "What do you want to study?",
      subtitle: "Choose the study level you are planning for.",
      key: "study",
      options: [
        { value: "bachelors", label: "Bachelor's Degree", emoji: "🎓" },
        { value: "masters", label: "Master's Degree", emoji: "📚" },
        { value: "diploma", label: "Diploma / Certification", emoji: "📜" },
        { value: "unsure", label: "I'm Not Sure Yet", emoji: "🤔" }
      ]
    }
  ]

  const [currentStep, setCurrentStep] = useState(0)

  const [answers, setAnswers] = useState({
    interest: "",
    strength: "",
    goal: "",
    country: "",
    study: ""
  })

  const [showResult, setShowResult] = useState(false)

  const handleSelect = (value) => {

    const key = questions[currentStep].key

    setAnswers({
      ...answers,
      [key]: value
    })

  }

  const nextStep = () => {

    if (!answers[questions[currentStep].key]) {
      return
    }

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setShowResult(true)
    }

  }

  const previousStep = () => {

    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }

  }

  const restart = () => {

    setAnswers({
      interest: "",
      strength: "",
      goal: "",
      country: "",
      study: ""
    })

    setCurrentStep(0)
    setShowResult(false)

  }

  const getCareerResult = () => {

    const { interest, strength, goal } = answers

    if (
      interest === "design" ||
      strength === "creativity" ||
      goal === "creative"
    ) {
      return {
        career: "UI/UX Designer",
        match: "92%",
        emoji: "🎨",
        description:
          "Your creativity, visual thinking and interest in design make UI/UX Design a strong career match for you.",
        skills: [
          "UI Design",
          "UX Research",
          "Figma",
          "Prototyping",
          "Design Thinking"
        ]
      }
    }

    if (
      interest === "technology" ||
      strength === "technical"
    ) {
      return {
        career: "Software Developer",
        match: "94%",
        emoji: "💻",
        description:
          "Your interest in technology and technical problem-solving makes software development a great match.",
        skills: [
          "Programming",
          "Data Structures",
          "Web Development",
          "Git & GitHub",
          "Problem Solving"
        ]
      }
    }

    if (
      interest === "data" ||
      strength === "analytical"
    ) {
      return {
        career: "Data Analyst",
        match: "91%",
        emoji: "📊",
        description:
          "Your analytical mindset and interest in data make data analytics a suitable career direction.",
        skills: [
          "Excel",
          "SQL",
          "Python",
          "Data Visualization",
          "Statistics"
        ]
      }
    }

    if (
      interest === "business" ||
      strength === "leadership" ||
      goal === "entrepreneur"
    ) {
      return {
        career: "Business & Management",
        match: "89%",
        emoji: "📈",
        description:
          "Your leadership abilities and business interests make management and entrepreneurship strong options.",
        skills: [
          "Leadership",
          "Business Strategy",
          "Marketing",
          "Communication",
          "Project Management"
        ]
      }
    }

    if (
      interest === "engineering" ||
      strength === "problem-solving"
    ) {
      return {
        career: "Technology Engineer",
        match: "90%",
        emoji: "⚙️",
        description:
          "Your problem-solving ability and engineering interests make technology-focused engineering a good match.",
        skills: [
          "Technical Skills",
          "Problem Solving",
          "Engineering Concepts",
          "Programming",
          "Project Development"
        ]
      }
    }

    return {
      career: "Digital Product Specialist",
      match: "87%",
      emoji: "🚀",
      description:
        "Your combination of interests and strengths suggests a career in digital products and technology.",
      skills: [
        "Product Thinking",
        "Communication",
        "Technology",
        "Problem Solving",
        "Project Management"
      ]
    }

  }

  const result = getCareerResult()

  const progress = ((currentStep + 1) / questions.length) * 100

  return (

    <div className="min-h-screen bg-[#F3F0EB]">

      <Navbar />

      <div className="px-6 md:px-16 pt-28 pb-20">

        <AnimatePresence mode="wait">

          {!showResult ? (

            <motion.div
              key="questions"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="max-w-5xl mx-auto"
            >

              {/* HERO */}

              <div className="text-center">

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[#0077B6] font-semibold tracking-wide"
                >
                  🎯 CAREER MATCH
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="text-4xl md:text-6xl font-bold text-[#03045E] mt-5"
                >
                  Match My Career & Goal
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-[#555B66] text-lg mt-5 max-w-2xl mx-auto"
                >
                  Tell us about your interests, strengths and goals.
                  We'll help you discover career paths that fit you.
                </motion.p>

              </div>


              {/* PROGRESS */}

              <div className="mt-12">

                <div className="flex justify-between text-sm font-semibold text-gray-500 mb-3">

                  <span>
                    Step {currentStep + 1} of {questions.length}
                  </span>

                  <span>
                    {Math.round(progress)}%
                  </span>

                </div>

                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">

                  <motion.div
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-[#0077B6] rounded-full"
                  />

                </div>

              </div>


              {/* QUESTION */}

              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-[32px] shadow-sm p-8 md:p-12 mt-10"
              >

                <div className="text-center">

                  <p className="text-[#0077B6] font-semibold">
                    QUESTION {currentStep + 1}
                  </p>

                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                    {questions[currentStep].title}
                  </h2>

                  <p className="text-gray-500 mt-3">
                    {questions[currentStep].subtitle}
                  </p>

                </div>


                {/* OPTIONS */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">

                  {questions[currentStep].options.map((option) => {

                    const selected =
                      answers[questions[currentStep].key] === option.value

                    return (

                      <motion.button
                        key={option.value}
                        whileHover={{ scale: 1.02, y: -3 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelect(option.value)}
                        className={`text-left p-6 rounded-2xl border-2 transition ${
                          selected
                            ? "border-[#0077B6] bg-blue-50 shadow-md"
                            : "border-gray-100 bg-gray-50 hover:border-blue-200"
                        }`}
                      >

                        <div className="flex items-center gap-5">

                          <div className="text-4xl">
                            {option.emoji}
                          </div>

                          <div>

                            <h3 className="font-bold text-lg text-gray-900">
                              {option.label}
                            </h3>

                            {selected && (
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-[#0077B6] text-sm mt-1 font-semibold"
                              >
                                Selected ✓
                              </motion.p>
                            )}

                          </div>

                        </div>

                      </motion.button>

                    )

                  })}

                </div>


                {/* NAVIGATION */}

                <div className="flex justify-between mt-10">

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={previousStep}
                    disabled={currentStep === 0}
                    className={`px-6 py-3 rounded-xl font-semibold ${
                      currentStep === 0
                        ? "text-gray-300 cursor-not-allowed"
                        : "text-gray-600 bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    ← Back
                  </motion.button>


                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={nextStep}
                    className={`px-8 py-3 rounded-xl font-semibold text-white ${
                      answers[questions[currentStep].key]
                        ? "bg-[#0077B6] hover:bg-[#005F8A]"
                        : "bg-gray-300 cursor-not-allowed"
                    }`}
                  >
                    {currentStep === questions.length - 1
                      ? "Find My Career →"
                      : "Next →"}
                  </motion.button>

                </div>

              </motion.div>

            </motion.div>

          ) : (

            /* RESULT */

            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-5xl mx-auto"
            >

              <div className="text-center">

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                  className="text-7xl"
                >
                  🎉
                </motion.div>

                <p className="text-[#0077B6] font-semibold mt-6">
                  YOUR CAREER MATCH
                </p>

                <h1 className="text-4xl md:text-6xl font-bold text-[#03045E] mt-3">
                  You might be a great fit for...
                </h1>

              </div>


              {/* RESULT CARD */}

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bg-white rounded-[36px] shadow-lg p-8 md:p-12 mt-10"
              >

                <div className="text-center">

                  <div className="text-7xl">
                    {result.emoji}
                  </div>

                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-5">
                    {result.career}
                  </h2>

                  <div className="inline-block mt-5 bg-green-100 text-green-700 px-5 py-2 rounded-full font-bold">
                    {result.match} Match
                  </div>

                  <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
                    {result.description}
                  </p>

                </div>


                {/* SKILLS */}

                <div className="mt-10">

                  <h3 className="text-2xl font-bold text-gray-900">
                    Recommended Skills
                  </h3>

                  <div className="flex flex-wrap gap-3 mt-5">

                    {result.skills.map((skill) => (

                      <span
                        key={skill}
                        className="bg-blue-50 text-[#0077B6] px-5 py-3 rounded-xl font-semibold"
                      >
                        {skill}
                      </span>

                    ))}

                  </div>

                </div>


                {/* STUDY DESTINATION */}

                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

                  <div className="bg-[#F3F0EB] rounded-2xl p-6">

                    <p className="text-gray-500 text-sm font-semibold">
                      PREFERRED DESTINATION
                    </p>

                    <p className="text-xl font-bold text-gray-900 mt-2">
                      {answers.country === "canada" && "🇨🇦 Canada"}
                      {answers.country === "uk" && "🇬🇧 United Kingdom"}
                      {answers.country === "australia" && "🇦🇺 Australia"}
                      {answers.country === "usa" && "🇺🇸 USA"}
                      {answers.country === "india" && "🇮🇳 India"}
                      {answers.country === "anywhere" && "🌍 Anywhere"}
                    </p>

                  </div>


                  <div className="bg-[#F3F0EB] rounded-2xl p-6">

                    <p className="text-gray-500 text-sm font-semibold">
                      STUDY PLAN
                    </p>

                    <p className="text-xl font-bold text-gray-900 mt-2">
                      {answers.study === "bachelors" && "🎓 Bachelor's Degree"}
                      {answers.study === "masters" && "📚 Master's Degree"}
                      {answers.study === "diploma" && "📜 Diploma / Certification"}
                      {answers.study === "unsure" && "🤔 Still Exploring"}
                    </p>

                  </div>

                </div>


                {/* BUTTONS */}

                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={restart}
                    className="px-7 py-4 rounded-2xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition"
                  >
                    ↻ Retake Match
                  </motion.button>

                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                  >

                    <Link
                      to="/destinations"
                      className="inline-block px-7 py-4 rounded-2xl bg-[#0077B6] text-white font-semibold hover:bg-[#005F8A] transition"
                    >
                      Explore Study Destinations →
                    </Link>

                  </motion.div>

                </div>

              </motion.div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

    </div>
  )
}

export default CareerMatch