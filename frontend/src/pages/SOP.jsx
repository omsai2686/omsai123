import { Link } from "react-router-dom"
import { motion } from "framer-motion"

function SOP() {
  const sections = [
    {
      number: "01",
      title: "Introduction",
      text: "Introduce yourself, your academic interests and what motivated you to pursue further studies.",
    },
    {
      number: "02",
      title: "Academic Background",
      text: "Explain your educational journey, relevant subjects, projects and achievements.",
    },
    {
      number: "03",
      title: "Why This Course?",
      text: "Clearly explain why you chose the course and how it connects with your interests and goals.",
    },
    {
      number: "04",
      title: "Why This University?",
      text: "Show that you have researched the university and explain why it is the right fit for you.",
    },
    {
      number: "05",
      title: "Career Goals",
      text: "Describe your short-term and long-term career goals and how the course will help you achieve them.",
    },
    {
      number: "06",
      title: "Conclusion",
      text: "End confidently by bringing your motivation, goals and suitability together.",
    },
  ]

  const dos = [
    "Be honest and specific about your experiences.",
    "Connect your academic background with your future goals.",
    "Research the university and course before writing.",
    "Keep your writing clear, structured and personal.",
    "Proofread your SOP before submitting it.",
  ]

  const donts = [
    "Do not copy SOP samples from the internet.",
    "Avoid unnecessary complicated vocabulary.",
    "Do not repeat your entire CV.",
    "Avoid generic statements that could apply to anyone.",
    "Never submit an SOP without proofreading it.",
  ]

  const mistakes = [
    {
      icon: "📋",
      title: "Too Generic",
      text: "Using common statements without explaining your personal motivation makes your SOP less memorable.",
    },
    {
      icon: "🔁",
      title: "Repeating the CV",
      text: "Your SOP should provide context and motivation instead of simply listing your achievements.",
    },
    {
      icon: "🎭",
      title: "Being Inauthentic",
      text: "Your SOP should sound like you. Avoid writing in a way that does not reflect your real experiences.",
    },
    {
      icon: "❌",
      title: "Poor Structure",
      text: "A confusing flow makes it difficult for the reader to understand your academic and career journey.",
    },
  ]

  const samples = [
    {
      icon: "💻",
      title: "Computer Science",
      text: "A sample SOP for students applying to Computer Science and related programs.",
    },
    {
      icon: "📊",
      title: "Data Science",
      text: "Explore how to present technical interests, academic projects and future goals.",
    },
    {
      icon: "💼",
      title: "Business & Management",
      text: "See how applicants can connect academic experiences with management and career goals.",
    },
  ]

  return (
    <div className="min-h-screen bg-[#F5F1E8] px-6 py-8 md:px-12">

      {/* BACK */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <Link
          to="/applications"
          className="inline-flex items-center text-[#173F35] font-semibold hover:text-[#557C5B] transition"
        >
          ← Back to Resources
        </Link>
      </motion.div>

      <div className="max-w-6xl mx-auto">

        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-8 bg-[#FFFDF8] rounded-[38px] p-10 md:p-14 border border-[#E5DDCE] shadow-sm"
        >
          <div className="flex items-center gap-4">

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="w-14 h-14 rounded-2xl bg-[#DCE8D7] flex items-center justify-center text-3xl"
            >
              ✍️
            </motion.div>

            <div>
              <p className="text-[#557C5B] font-bold tracking-wide text-sm">
                STATEMENT OF PURPOSE
              </p>

              <p className="text-[#7A766D] text-sm mt-1">
                Your guide to writing a strong SOP
              </p>
            </div>

          </div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="text-5xl md:text-6xl font-extrabold text-[#173F35] mt-8 leading-tight max-w-4xl"
          >
            Tell your story,
            <span className="text-[#557C5B]"> with purpose.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-[#6F6B63] text-lg mt-6 max-w-3xl leading-relaxed"
          >
            Learn how to write a clear, authentic and compelling Statement
            of Purpose that connects your academic journey, motivation and
            future goals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4 mt-9"
          >
            <a
              href="#how-to-write"
              className="bg-[#173F35] text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-[#557C5B] transition"
            >
              Learn How to Write →
            </a>

            <a
              href="#samples"
              className="border border-[#C9BFAE] text-[#173F35] px-7 py-3.5 rounded-xl font-semibold hover:bg-[#F0E9DC] transition"
            >
              View Samples
            </a>
          </motion.div>
        </motion.section>

        {/* WHAT IS SOP */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <p className="text-[#557C5B] font-bold tracking-wide text-sm">
            UNDERSTAND THE SOP
          </p>

          <h2 className="text-4xl font-extrabold text-[#173F35] mt-3">
            More than an application essay.
          </h2>

          <p className="text-[#6F6B63] text-lg mt-4 max-w-3xl leading-relaxed">
            A Statement of Purpose gives universities a deeper understanding
            of who you are, why you want to study a particular course and
            where you want your education to take you.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9">

            {[
              ["🎯", "Show Motivation", "Explain what drives your academic and professional interests."],
              ["🧩", "Connect Your Journey", "Connect your experiences, skills and education with your chosen course."],
              ["🚀", "Share Your Goals", "Show how the program fits into your future plans."],
            ].map((item, index) => (
              <motion.div
                key={item[1]}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -7 }}
                className="bg-[#E8E0D1] p-8 rounded-[28px] border border-[#DDD2C1] transition"
              >
                <div className="text-4xl">{item[0]}</div>

                <h3 className="text-xl font-bold text-[#173F35] mt-5">
                  {item[1]}
                </h3>

                <p className="text-[#6F6B63] mt-3 leading-relaxed">
                  {item[2]}
                </p>
              </motion.div>
            ))}

          </div>
        </motion.section>

        {/* HOW TO WRITE */}
        <motion.section
          id="how-to-write"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="bg-[#FFFDF8] rounded-[38px] p-10 md:p-12 border border-[#E5DDCE] shadow-sm">

            <p className="text-[#557C5B] font-bold tracking-wide text-sm">
              HOW TO WRITE SOP
            </p>

            <h2 className="text-4xl font-extrabold text-[#173F35] mt-3">
              Build your SOP step by step.
            </h2>

            <p className="text-[#6F6B63] mt-4 max-w-2xl text-lg">
              A strong SOP has a clear flow. Use these sections to organise
              your story and make your purpose easy to understand.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

              {sections.map((section, index) => (
                <motion.div
                  key={section.number}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -6 }}
                  className="border border-[#DDD2C1] bg-[#F5F1E8] rounded-3xl p-7 transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#DCE8D7] text-[#173F35] flex items-center justify-center font-bold">
                    {section.number}
                  </div>

                  <h3 className="text-xl font-bold text-[#173F35] mt-5">
                    {section.title}
                  </h3>

                  <p className="text-[#6F6B63] mt-3 leading-relaxed">
                    {section.text}
                  </p>
                </motion.div>
              ))}

            </div>
          </div>
        </motion.section>

        {/* BEST SOP SAMPLES */}
        <motion.section
          id="samples"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <p className="text-[#557C5B] font-bold tracking-wide text-sm">
            BEST SOP SAMPLES
          </p>

          <h2 className="text-4xl font-extrabold text-[#173F35] mt-3">
            Learn from strong examples.
          </h2>

          <p className="text-[#6F6B63] text-lg mt-4 max-w-2xl">
            Explore sample structures to understand how different applicants
            present their academic journey and career goals.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9">

            {samples.map((sample, index) => (
              <motion.div
                key={sample.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
                className="bg-[#E8E0D1] rounded-[28px] p-8 border border-[#DDD2C1] transition"
              >
                <div className="text-4xl">{sample.icon}</div>

                <h3 className="text-2xl font-bold text-[#173F35] mt-5">
                  {sample.title}
                </h3>

                <p className="text-[#6F6B63] mt-3 leading-relaxed">
                  {sample.text}
                </p>

                <a
                  href="https://writeivy.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 bg-[#173F35] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#557C5B] transition"
                >
                  Explore Sample Guide →
                </a>
              </motion.div>
            ))}

          </div>
        </motion.section>

        {/* DOS AND DONTS */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <p className="text-[#557C5B] font-bold tracking-wide text-sm">
            DO'S & DON'TS
          </p>

          <h2 className="text-4xl font-extrabold text-[#173F35] mt-3">
            What makes an SOP stronger?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">

            {/* DOS */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-[#E2EBD8] rounded-[32px] p-9 border border-[#CBD9C4]"
            >
              <div className="text-4xl">✓</div>

              <h3 className="text-2xl font-bold text-[#173F35] mt-5">
                Do's
              </h3>

              <div className="space-y-4 mt-6">
                {dos.map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="text-[#557C5B] font-bold">✓</span>
                    <p className="text-[#5F655D]">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* DON'TS */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-[#EEE3D5] rounded-[32px] p-9 border border-[#DED0BD]"
            >
              <div className="text-4xl">✕</div>

              <h3 className="text-2xl font-bold text-[#173F35] mt-5">
                Don'ts
              </h3>

              <div className="space-y-4 mt-6">
                {donts.map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="text-[#9A6A52] font-bold">✕</span>
                    <p className="text-[#6F655C]">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </motion.section>

        {/* COMMON MISTAKES */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <p className="text-[#557C5B] font-bold tracking-wide text-sm">
            COMMON MISTAKES
          </p>

          <h2 className="text-4xl font-extrabold text-[#173F35] mt-3">
            Avoid the mistakes that weaken an SOP.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">

            {mistakes.map((mistake, index) => (
              <motion.div
                key={mistake.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-[#FFFDF8] rounded-[28px] p-8 border border-[#E5DDCE] shadow-sm"
              >
                <div className="text-4xl">{mistake.icon}</div>

                <h3 className="text-xl font-bold text-[#173F35] mt-5">
                  {mistake.title}
                </h3>

                <p className="text-[#6F6B63] mt-3 leading-relaxed">
                  {mistake.text}
                </p>
              </motion.div>
            ))}

          </div>
        </motion.section>

        {/* CHECKLIST */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="bg-[#173F35] rounded-[36px] p-10 md:p-12 text-white">

            <p className="text-[#AFC9A7] font-bold tracking-wide text-sm">
              BEFORE YOU SUBMIT
            </p>

            <h2 className="text-4xl font-extrabold mt-3">
              Your final SOP checklist.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

              {[
                "My SOP clearly explains why I chose this course.",
                "I have explained why I chose this university.",
                "My academic background connects with my goals.",
                "My career goals are clearly mentioned.",
                "The SOP sounds personal and authentic.",
                "I have checked grammar, spelling and formatting.",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  className="flex gap-3 items-start"
                >
                  <span className="w-7 h-7 rounded-full bg-[#75A477] flex items-center justify-center shrink-0">
                    ✓
                  </span>

                  <p className="text-white/85">
                    {item}
                  </p>
                </motion.div>
              ))}

            </div>
          </div>
        </motion.section>

        {/* FINAL CTA */}
        <motion.section
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 mb-10"
        >
          <div className="bg-[#557C5B] rounded-[36px] p-10 md:p-14 text-white text-center">

            <p className="text-[#DCE8D7] font-semibold tracking-wide">
              READY TO WRITE?
            </p>

            <h2 className="text-4xl font-extrabold mt-3">
              Turn your journey into your story.
            </h2>

            <p className="text-white/80 text-lg mt-4 max-w-2xl mx-auto">
              Start with your experiences, connect them to your goals
              and create an SOP that genuinely represents you.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-8">

              <a
                href="#how-to-write"
                className="bg-white text-[#173F35] px-7 py-3.5 rounded-xl font-bold hover:bg-[#F5F1E8] transition"
              >
                Start Writing →
              </a>

              <Link
                to="/applications"
                className="border border-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white hover:text-[#173F35] transition"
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

export default SOP