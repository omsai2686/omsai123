import { Link } from "react-router-dom"
import { motion } from "framer-motion"

function IELTS() {
  const sections = [
    {
      icon: "🎧",
      title: "Listening",
      text: "Improve your ability to understand conversations, discussions and different English accents.",
      bg: "bg-[#F3EAE0]",
    },
    {
      icon: "📖",
      title: "Reading",
      text: "Build reading speed, vocabulary and the ability to quickly find important information.",
      bg: "bg-[#75E6DA]",
    },
    {
      icon: "✍️",
      title: "Writing",
      text: "Learn how to structure answers, develop ideas and write clearly and effectively.",
      bg: "bg-[#F3EAE0]",
    },
    {
      icon: "🗣️",
      title: "Speaking",
      text: "Build confidence, fluency, pronunciation and natural English communication skills.",
      bg: "bg-[#75E6DA]",
    },
  ]

  const roadmap = [
    {
      number: "01",
      title: "Assess",
      text: "Understand your current English level and identify your weak areas.",
    },
    {
      number: "02",
      title: "Learn",
      text: "Build vocabulary, grammar and the skills required for each IELTS section.",
    },
    {
      number: "03",
      title: "Practice",
      text: "Practise Listening, Reading, Writing and Speaking regularly.",
    },
    {
      number: "04",
      title: "Mock Tests",
      text: "Test yourself under exam-like conditions and track your performance.",
    },
    {
      number: "05",
      title: "Analyse",
      text: "Review your mistakes and focus on the areas where you lose marks.",
    },
    {
      number: "06",
      title: "Improve",
      text: "Repeat targeted practice until you consistently reach your target score.",
    },
  ]

  const weeks = [
    {
      week: "WEEK 01",
      title: "Build Your Foundation",
      text: "Focus on grammar, vocabulary and understanding the IELTS format.",
    },
    {
      week: "WEEK 02",
      title: "Listening & Reading",
      text: "Practise passages, audio exercises and time management.",
    },
    {
      week: "WEEK 03",
      title: "Writing & Speaking",
      text: "Work on answer structure, fluency, grammar and pronunciation.",
    },
    {
      week: "WEEK 04",
      title: "Mock Tests & Revision",
      text: "Take mock tests, analyse mistakes and revise your weak areas.",
    },
  ]

  const practiceResources = [
    {
      icon: "🎧",
      title: "Listening Practice",
      description:
        "Practise conversations, audio exercises and IELTS listening tests.",
      youtube:
        "https://www.youtube.com/results?search_query=IELTS+listening+practice",
      official: "https://ielts.org/take-a-test/preparation-resources",
    },
    {
      icon: "🗣️",
      title: "Speaking Practice",
      description:
        "Practise speaking questions, pronunciation and fluency.",
      youtube:
        "https://www.youtube.com/results?search_query=IELTS+speaking+practice",
      official: "https://ielts.org/take-a-test/preparation-resources",
    },
    {
      icon: "📖",
      title: "Reading Practice",
      description:
        "Improve comprehension, vocabulary and reading speed.",
      youtube:
        "https://www.youtube.com/results?search_query=IELTS+reading+practice",
      official: "https://ielts.org/take-a-test/preparation-resources",
    },
    {
      icon: "✍️",
      title: "Writing Practice",
      description:
        "Learn essay structures, sample answers and useful strategies.",
      youtube:
        "https://www.youtube.com/results?search_query=IELTS+writing+practice",
      official: "https://ielts.org/take-a-test/preparation-resources",
    },
  ]

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="min-h-screen bg-[#F3EAE0]/40 p-6 md:p-12">

      {/* BACK */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <Link
          to="/applications"
          className="inline-flex items-center text-[#05445E] font-semibold hover:text-[#189AB4] transition"
        >
          ← Back to Resources
        </Link>
      </motion.div>

      <div className="max-w-6xl mx-auto">

        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white rounded-[36px] p-10 md:p-14 mt-8 shadow-sm border border-[#F3EAE0]"
        >
          <div className="flex items-center gap-4">

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-14 h-14 bg-[#F3EAE0] rounded-2xl flex items-center justify-center text-3xl"
            >
              🎯
            </motion.div>

            <div>
              <p className="text-[#189AB4] font-bold tracking-wide text-sm">
                IELTS PREPARATION
              </p>

              <p className="text-gray-500 text-sm mt-1">
                Your complete preparation guide
              </p>
            </div>

          </div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="text-5xl md:text-6xl font-extrabold text-[#05445E] mt-8 leading-tight max-w-4xl"
          >
            Your IELTS journey,
            <span className="text-[#189AB4]"> simplified.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="text-gray-600 text-lg mt-6 max-w-3xl leading-relaxed"
          >
            Understand the IELTS exam, practise each skill, follow a
            structured preparation plan and work confidently towards
            your target band score.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap gap-4 mt-9"
          >
            <a
              href="#practice-lab"
              className="bg-[#05445E] text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-[#189AB4] transition shadow-md"
            >
              Start Preparing →
            </a>

            <a
              href="#roadmap"
              className="border border-[#75E6DA] px-7 py-3.5 rounded-xl font-semibold text-[#05445E] hover:bg-[#F3EAE0] transition"
            >
              View Roadmap
            </a>
          </motion.div>
        </motion.div>

        {/* IELTS STRUCTURE */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <p className="text-[#189AB4] font-bold tracking-wide text-sm">
            UNDERSTAND THE IELTS STRUCTURE
          </p>

          <h2 className="text-4xl font-extrabold text-[#05445E] mt-3">
            Four skills. One target.
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl text-lg">
            IELTS evaluates four core English language skills.
            Build each one step by step.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">

            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="bg-white p-8 rounded-[28px] border border-[#F3EAE0] shadow-sm hover:shadow-xl transition"
              >
                <div className="flex items-center justify-between">

                  <div
                    className={`w-14 h-14 ${section.bg} rounded-2xl flex items-center justify-center text-3xl`}
                  >
                    {section.icon}
                  </div>

                  <span className="text-sm font-bold text-gray-400">
                    0{index + 1}
                  </span>

                </div>

                <h3 className="text-2xl font-bold text-[#05445E] mt-6">
                  {section.title}
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  {section.text}
                </p>
              </motion.div>
            ))}

          </div>
        </motion.section>

        {/* PRACTICE */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="bg-white rounded-[36px] p-10 md:p-12 border border-[#F3EAE0] shadow-sm">

            <p className="text-[#189AB4] font-bold tracking-wide text-sm">
              PRACTICE
            </p>

            <h2 className="text-4xl font-extrabold text-[#05445E] mt-3">
              Practice makes progress.
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl text-lg">
              Use practice tests and sample material to understand
              your strengths and improve your weak areas.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">

              <motion.div
                whileHover={{ y: -7 }}
                transition={{ duration: 0.2 }}
                className="bg-[#F3EAE0] rounded-3xl p-8"
              >
                <div className="text-4xl">📝</div>

                <h3 className="text-2xl font-bold text-[#05445E] mt-5">
                  IELTS Mock Tests
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Test yourself with IELTS-style questions and
                  understand how prepared you are.
                </p>

                <a
                  href="https://ielts.org/take-a-test/preparation-resources"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 bg-[#05445E] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#189AB4] transition"
                >
                  Practice Tests →
                </a>
              </motion.div>

              <motion.div
                whileHover={{ y: -7 }}
                transition={{ duration: 0.2 }}
                className="bg-[#75E6DA]/30 rounded-3xl p-8"
              >
                <div className="text-4xl">📄</div>

                <h3 className="text-2xl font-bold text-[#05445E] mt-5">
                  Sample Materials
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Explore official preparation material for
                  Listening, Reading, Writing and Speaking.
                </p>

                <a
                  href="https://ielts.org/take-a-test/preparation-resources"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 bg-[#189AB4] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#05445E] transition"
                >
                  View Materials →
                </a>
              </motion.div>

            </div>
          </div>
        </motion.section>

        {/* 30 DAY PLAN */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <p className="text-[#189AB4] font-bold tracking-wide text-sm">
            30-DAY PLAN
          </p>

          <h2 className="text-4xl font-extrabold text-[#05445E] mt-3">
            A simple plan to stay consistent.
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl">
            Follow a balanced four-week plan instead of trying to
            prepare everything at once.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">

            {weeks.map((week, index) => (
              <motion.div
                key={week.week}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 15px 35px rgba(5,68,94,0.10)",
                }}
                className="bg-white p-8 rounded-[28px] border border-[#F3EAE0] shadow-sm transition"
              >
                <span className="text-[#189AB4] font-bold text-sm">
                  {week.week}
                </span>

                <h3 className="text-2xl font-bold text-[#05445E] mt-3">
                  {week.title}
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  {week.text}
                </p>
              </motion.div>
            ))}

          </div>
        </motion.section>

        {/* ROADMAP */}
        <motion.section
          id="roadmap"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="bg-white rounded-[36px] p-10 md:p-12 border border-[#F3EAE0] shadow-sm">

            <p className="text-[#189AB4] font-bold tracking-wide text-sm">
              IELTS ROADMAP
            </p>

            <h2 className="text-4xl font-extrabold text-[#05445E] mt-3">
              From preparation to your target score.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

              {roadmap.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -6,
                    boxShadow: "0 15px 35px rgba(5,68,94,0.10)",
                  }}
                  className="border border-[#F3EAE0] rounded-3xl p-7 bg-white transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F3EAE0] text-[#05445E] flex items-center justify-center font-bold">
                    {step.number}
                  </div>

                  <h3 className="text-xl font-bold text-[#05445E] mt-5">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 mt-3 leading-relaxed">
                    {step.text}
                  </p>
                </motion.div>
              ))}

            </div>
          </div>
        </motion.section>

        {/* SCORE BETTER */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <p className="text-[#189AB4] font-bold tracking-wide text-sm">
            SCORE BETTER
          </p>

          <h2 className="text-4xl font-extrabold text-[#05445E] mt-3">
            Small strategies. Better results.
          </h2>

          <div className="bg-white rounded-[36px] p-10 mt-8 border border-[#F3EAE0] shadow-sm">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {[
                {
                  icon: "🎧",
                  title: "Listening",
                  text: "Read questions beforehand, listen for keywords and practise different English accents.",
                },
                {
                  icon: "📖",
                  title: "Reading",
                  text: "Practise skimming and scanning and manage your time across passages.",
                },
                {
                  icon: "✍️",
                  title: "Writing",
                  text: "Use a clear structure, support your ideas and leave time to proofread.",
                },
                {
                  icon: "🗣️",
                  title: "Speaking",
                  text: "Speak naturally, answer completely and practise expressing your ideas confidently.",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ x: 5 }}
                >
                  <h3 className="text-xl font-bold text-[#05445E]">
                    {item.icon} {item.title}
                  </h3>

                  <p className="text-gray-600 mt-2 leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}

            </div>
          </div>
        </motion.section>

        {/* PRACTICE LAB */}
        <motion.section
          id="practice-lab"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20"
        >
          <div className="mb-9">

            <p className="text-[#189AB4] font-bold tracking-wide text-sm">
              PRACTICE LAB
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#05445E] mt-3">
              Keep practising outside Globalyn.
            </h2>

            <p className="text-gray-600 text-lg mt-4 max-w-2xl">
              Explore useful external resources to strengthen
              your IELTS preparation.
            </p>

          </div>

          <div className="bg-white rounded-[32px] border border-[#F3EAE0] shadow-sm overflow-hidden">

            {practiceResources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ x: 5 }}
                className={`p-7 md:p-8 ${
                  index !== practiceResources.length - 1
                    ? "border-b border-[#F3EAE0]"
                    : ""
                } hover:bg-[#F3EAE0]/30 transition`}
              >

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

                  <div className="flex items-center gap-5">

                    <div className="w-14 h-14 rounded-2xl bg-[#F3EAE0] flex items-center justify-center text-3xl shrink-0">
                      {resource.icon}
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#05445E]">
                        {resource.title}
                      </h3>

                      <p className="text-gray-600 mt-1">
                        {resource.description}
                      </p>
                    </div>

                  </div>

                  <div className="flex flex-wrap gap-3">

                    <a
                      href={resource.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 bg-[#F3EAE0] text-[#05445E] rounded-xl font-semibold hover:bg-[#75E6DA] transition"
                    >
                      YouTube →
                    </a>

                    <a
                      href={resource.official}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 bg-[#05445E] text-white rounded-xl font-semibold hover:bg-[#189AB4] transition"
                    >
                      Official →
                    </a>

                  </div>

                </div>

              </motion.div>
            ))}

          </div>

          {/* TRUSTED RESOURCES */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-8 bg-[#05445E] rounded-[32px] p-8 md:p-10"
          >
            <p className="text-[#75E6DA] font-bold tracking-wide text-sm">
              TRUSTED RESOURCES
            </p>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">

              <div>
                <h3 className="text-2xl font-bold text-white mt-2">
                  Continue learning with trusted platforms.
                </h3>

                <p className="text-white/70 mt-2">
                  Use official IELTS preparation resources alongside
                  your regular practice.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">

                <a
                  href="https://ielts.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/10 text-white rounded-xl hover:bg-[#189AB4] transition"
                >
                  IELTS.org
                </a>

                <a
                  href="https://takeielts.britishcouncil.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/10 text-white rounded-xl hover:bg-[#189AB4] transition"
                >
                  British Council
                </a>

                <a
                  href="https://ielts.idp.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/10 text-white rounded-xl hover:bg-[#189AB4] transition"
                >
                  IDP IELTS
                </a>

              </div>

            </div>
          </motion.div>

        </motion.section>

        {/* FINAL CTA */}
        <motion.section
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 mb-10"
        >

          <div className="bg-[#189AB4] rounded-[36px] p-10 md:p-14 text-white text-center">

            <p className="text-[#F3EAE0] font-semibold tracking-wide">
              READY WHEN YOU ARE
            </p>

            <h2 className="text-4xl font-extrabold mt-3">
              Start building your IELTS score.
            </h2>

            <p className="text-white/80 text-lg mt-4 max-w-2xl mx-auto">
              Practise consistently, track your progress and
              move closer to your target band score.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-8">

              <a
                href="#practice-lab"
                className="bg-white text-[#05445E] px-7 py-3.5 rounded-xl font-bold hover:bg-[#F3EAE0] transition"
              >
                Start Practising →
              </a>

              <Link
                to="/applications"
                className="border border-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white hover:text-[#05445E] transition"
              >
                Back to Resources
              </Link>

            </div>

          </div>

        </motion.section>

      </div>
    </div>
  )
}

export default IELTS