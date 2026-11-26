import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import TestimonialsSection from "../components/TestimonialsSection"
import DestinationsSection from "../components/DestinationsSection"
import { motion } from "framer-motion"
import Navbar from "../components/Navbar"
import heroImage from "../assets/students2.jpg"

function Home() {
  return (
    <div className="min-h-screen bg-[#F3F0EB] text-[#03045E]">

      <Navbar />

      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden bg-[#006FA6]">

        <div className="max-w-7xl mx-auto px-8 md:px-16 py-20 md:py-28">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* LEFT SIDE */}

            <div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-[#F8F4EA] font-bold tracking-widest text-sm"
              >
                AI-POWERED STUDY ABROAD ECOSYSTEM
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#F8F4EA] leading-[1.05] mt-6"
              >
                
    From Dreams
  <br />
  <span className="whitespace-nowrap">
    to <span className="text-[#F8F4EA] ml-3">Destinations.</span>
  </span>


              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="mt-7 text-lg md:text-xl text-[#F8F4EA]/80 leading-relaxed max-w-xl"
              >
                Globalyn simplifies your entire study abroad journey —
                universities, scholarships, applications, visas, and your
                personalized roadmap in one intelligent platform.
              </motion.p>

              {/* BUTTONS */}

              <div className="mt-10 flex flex-col sm:flex-row gap-4">

                <Link
                  to="/signup"
                  className="border border-white/40 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-[#03045E] transition text-center"
                >
                  Create Profile →
                </Link>

                <Link
                  to="/Destinations"
                  className="border border-white/40 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-[#03045E] transition text-center"
                >
                  Explore Features
                </Link>

              </div>

              <p className="text-[#F8F4EA]/80 text-sm mt-6">
                Find your course. Find your university. Find your future.
              </p>

            </div>


            {/* RIGHT SIDE — IMAGE */}

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="relative"
            >

              <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#00B4D8]/20 rounded-full blur-2xl">
              </div>

              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#0077B6]/20 rounded-full blur-3xl">
              </div>

              <div className="relative bg-white p-1 rounded-[20px] shadow-2xl">

                <img
                  src={heroImage}
                  alt="Students studying abroad"
                  className="w-full h-[430px] md:h-[500px] object-cover rounded-[28px]"
                />

                {/* FLOATING CARD */}

                <div className="absolute bottom-9 left-8 right-8 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl">

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-[#CAF0F8] flex items-center justify-center text-2xl">
                      🎓
                    </div>

                    <div>

                      <p className="font-bold text-[#03045E]">
                        Your journey starts here
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        Discover opportunities worldwide.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* ================= STATS ================= */}

      <div className="px-8 md:px-16 py-20 bg-[#F3F0EB]">

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-white p-8 rounded-[28px] text-center border border-[#E5E1DB] shadow-sm hover:shadow-lg hover:-translate-y-1 transition">

            <h1 className="text-4xl md:text-5xl font-bold text-[#03045E]">
              50K+
            </h1>

            <p className="text-gray-500 mt-3">
              Students Guided
            </p>

          </div>


          <div className="bg-white p-8 rounded-[28px] text-center border border-[#E5E1DB] shadow-sm hover:shadow-lg hover:-translate-y-1 transition">

            <h1 className="text-4xl md:text-5xl font-bold text-[#0077B6]">
              120+
            </h1>

            <p className="text-gray-500 mt-3">
              Universities
            </p>

          </div>


          <div className="bg-white p-8 rounded-[28px] text-center border border-[#E5E1DB] shadow-sm hover:shadow-lg hover:-translate-y-1 transition">

            <h1 className="text-4xl md:text-5xl font-bold text-[#00B4D8]">
              30+
            </h1>

            <p className="text-gray-500 mt-3">
              Countries
            </p>

          </div>


          <div className="bg-white p-8 rounded-[28px] text-center border border-[#E5E1DB] shadow-sm hover:shadow-lg hover:-translate-y-1 transition">

            <h1 className="text-4xl md:text-5xl font-bold text-[#03045E]">
              5K+
            </h1>

            <p className="text-gray-500 mt-3">
              Scholarships
            </p>

          </div>

        </div>

      </div>


      {/* ================= HOW IT WORKS ================= */}

      <section
        id="how-it-works"
        className="px-8 md:px-16 py-28 bg-[#F3F0EB]"
      >

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <div>

            <p className="text-[#0077B6] font-bold tracking-wide">
              HOW IT WORKS
            </p>

            <h1 className="text-5xl md:text-6xl font-extrabold text-[#03045E] mt-6 leading-tight">

              Your study abroad{" "}

              <span className="text-[#00B4D8]">
                journey, simplified.
              </span>

            </h1>

            <p className="text-gray-600 text-lg mt-8 leading-relaxed max-w-xl">
              From understanding your academic profile to reaching your
              dream destination, Globalyn brings every important step
              together in one intelligent ecosystem.
            </p>


            <div className="mt-12 bg-white rounded-[36px] p-8 shadow-sm border border-[#E5E1DB]">

              <p className="text-sm font-bold text-gray-400 tracking-widest">
                YOUR GLOBALYN JOURNEY
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-7">

                <span className="px-4 py-3 bg-[#CAF0F8] text-[#03045E] rounded-xl font-semibold">
                  Profile
                </span>

                <span className="text-[#0077B6] text-xl">
                  →
                </span>

                <span className="px-4 py-3 bg-[#CAF0F8] text-[#03045E] rounded-xl font-semibold">
                  Universities
                </span>

                <span className="text-[#0077B6] text-xl">
                  →
                </span>

                <span className="px-4 py-3 bg-[#CAF0F8] text-[#03045E] rounded-xl font-semibold">
                  Scholarships
                </span>

                <span className="text-[#0077B6] text-xl">
                  →
                </span>

                <span className="px-4 py-3 bg-[#CAF0F8] text-[#03045E] rounded-xl font-semibold">
                  AbroadBuddy
                </span>

                <span className="text-[#0077B6] text-xl">
                  →
                </span>

                <span className="px-4 py-3 bg-[#CAF0F8] text-[#03045E] rounded-xl font-semibold">
                  Destination
                </span>

              </div>

            </div>

          </div>


          {/* RIGHT */}

          <div className="relative">

            <div className="absolute left-[31px] top-10 bottom-10 w-[2px] bg-[#D9EAF0] hidden md:block">
            </div>


            {/* STEP 01 */}

            <div className="relative flex gap-7 mb-12">

              <div className="relative z-10 w-16 h-16 shrink-0 rounded-full bg-[#03045E] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                01
              </div>

              <div>

                <p className="text-[#0077B6] font-bold text-sm">
                  START HERE
                </p>

                <h2 className="text-2xl font-bold text-[#03045E] mt-2">
                  Create Your Profile
                </h2>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Add your academics, interests, preferred countries
                  and career goals to build your personalized profile.
                </p>

              </div>

            </div>


            {/* STEP 02 */}

            <div className="relative flex gap-7 mb-12">

              <div className="relative z-10 w-16 h-16 shrink-0 rounded-full bg-[#0077B6] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                02
              </div>

              <div>

                <p className="text-[#0077B6] font-bold text-sm">
                  DISCOVER
                </p>

                <h2 className="text-2xl font-bold text-[#03045E] mt-2">
                  Explore Universities
                </h2>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Discover universities and study destinations
                  that align with your academic goals.
                </p>

              </div>

            </div>


            {/* STEP 03 */}

            <div className="relative flex gap-7 mb-12">

              <div className="relative z-10 w-16 h-16 shrink-0 rounded-full bg-[#03045E] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                03
              </div>

              <div>

                <p className="text-[#0077B6] font-bold text-sm">
                  PLAN
                </p>

                <h2 className="text-2xl font-bold text-[#03045E] mt-2">
                  Find Scholarships
                </h2>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Explore scholarship opportunities that match
                  your academic and financial profile.
                </p>

              </div>

            </div>


            {/* STEP 04 */}

            <div className="relative flex gap-7 mb-12">

              <div className="relative z-10 w-16 h-16 shrink-0 rounded-full bg-[#0077B6] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                04
              </div>

              <div>

                <p className="text-[#0077B6] font-bold text-sm">
                  CONNECT
                </p>

                <h2 className="text-2xl font-bold text-[#03045E] mt-2">
                  Meet Your AbroadBuddy
                </h2>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Connect with mentors and fellow students,
                  ask questions, share experiences and get
                  real-world guidance.
                </p>

              </div>

            </div>


            {/* STEP 05 */}

            <div className="relative flex gap-7">

              <div className="relative z-10 w-16 h-16 shrink-0 rounded-full bg-[#03045E] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                05
              </div>

              <div>

                <p className="text-[#0077B6] font-bold text-sm">
                  MOVE FORWARD
                </p>

                <h2 className="text-2xl font-bold text-[#03045E] mt-2">
                  Reach Your Destination
                </h2>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Track your applications, prepare for your next steps
                  and move closer to your dream destination.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= DESTINATIONS ================= */}

      <DestinationsSection />


      {/* ================= ABOUT ================= */}

      <section
        id="about-us"
        className="px-8 md:px-16 py-28 bg-white"
      >

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          <div>

            <p className="text-[#0077B6] font-bold">
              ABOUT GLOBALYN
            </p>

            <h1 className="text-5xl font-extrabold text-[#03045E] mt-6 leading-tight">
              Your global education journey,
              all in one place.
            </h1>

            <p className="text-gray-600 mt-8 text-lg leading-relaxed">
              Globalyn is an AI-powered study abroad ecosystem designed
              to simplify the journey of students who dream of studying
              overseas.
            </p>

            <p className="text-gray-600 mt-5 text-lg leading-relaxed">
              From discovering universities and scholarships to planning
              applications, visas and your future roadmap, Globalyn brings
              everything together in one intelligent platform.
            </p>

          </div>


          <div className="bg-[#F3F0EB] p-8 rounded-[40px] border border-[#E5E1DB]">

            <div className="grid grid-cols-2 gap-5">

              <div className="bg-white p-6 rounded-3xl border border-[#E5E1DB]">

                <div className="text-4xl">
                  🌍
                </div>

                <h3 className="text-xl font-bold text-[#03045E] mt-5">
                  Global Opportunities
                </h3>

                <p className="text-gray-600 mt-3">
                  Explore study opportunities across the world.
                </p>

              </div>


              <div className="bg-[#CAF0F8] p-6 rounded-3xl">

                <div className="text-4xl">
                  🤖
                </div>

                <h3 className="text-xl font-bold text-[#03045E] mt-5">
                  AI-Powered
                </h3>

                <p className="text-gray-600 mt-3">
                  Smart tools to help you make better decisions.
                </p>

              </div>


              <div className="bg-white p-6 rounded-3xl border border-[#E5E1DB]">

                <div className="text-4xl">
                  🎓
                </div>

                <h3 className="text-xl font-bold text-[#03045E] mt-5">
                  Student Focused
                </h3>

                <p className="text-gray-600 mt-3">
                  Built around your goals and academic journey.
                </p>

              </div>


              <div className="bg-[#CAF0F8] p-6 rounded-3xl">

                <div className="text-4xl">
                  🚀
                </div>

                <h3 className="text-xl font-bold text-[#03045E] mt-5">
                  From Dreams to Destinations
                </h3>

                <p className="text-gray-600 mt-3">
                  Turning your study abroad plans into reality.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= TESTIMONIALS ================= */}

      <TestimonialsSection />


      {/* ================= FOOTER ================= */}

      <Footer />

    </div>
  )
}

export default Home