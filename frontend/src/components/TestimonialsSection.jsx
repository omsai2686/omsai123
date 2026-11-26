import { useState } from "react"
import { useNavigate } from "react-router-dom"

function TestimonialsSection() {

  const navigate = useNavigate()

  const students = [
    {
      name: "Samantha Roy",
      university: "University of Toronto, Ontario",
      course: "MSc in Project Management",
      image:
        "https://images.unsplash.com/photo-1621274790572-7c32596bc67f?q=80&w=627&auto=format&fit=crop",
      review:
        "Globalyn provided clear guidance throughout my admission process. The university recommendations matched my profile perfectly and saved me a lot of research time.",
    },

    {
      name: "Arnav Mehta",
      university: "University of California, Berkeley",
      course: "Bachelor's of Game Development",
      image:
        "https://img.magnific.com/free-photo/university-student-big-city-holding-his-notes_23-2148288538.jpg?semt=ais_hybrid&w=740&q=80",
      review:
        "I really liked how organized everything was on one platform — applications, scholarships, deadlines and visa tracking. It made the process less stressful.",
    },

    {
      name: "Janet Pinto",
      university: "University of Melbourne, Australia",
      course: "Master of Business Administration",
      image:
        "https://plus.unsplash.com/premium_photo-1681681082157-b7b3d3e8d4f5?q=80&w=687&auto=format&fit=crop",
      review:
        "Globalyn simplified the visa preparation process with reminders, document tracking and interview guidance. It made everything feel manageable.",
    },
  ]

  const [activeStudent, setActiveStudent] = useState(0)

  const student = students[activeStudent]

  return (
    <section className="relative overflow-hidden bg-[#F3F0EB] px-8 md:px-16 py-24 md:py-32">

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

        {/* ================= LEFT ================= */}

        <div className="max-w-2xl">

          <p className="text-[#0077B6] font-semibold tracking-[0.18em] text-sm uppercase">
            Student Success Stories
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#03045E] mt-6 leading-tight">
            Real students.
            <br />
            Real journeys.
            <br />
            <span className="text-[#00B4D8]">
              Real success.
            </span>
          </h1>

          <p className="text-[#5B6470] mt-8 text-lg leading-relaxed max-w-xl">
            Hear from students who used Globalyn to simplify their
            study abroad journey and move closer to their dream
            destinations.
          </p>


          {/* Review */}

          <div className="mt-12 max-w-xl">

            <div className="text-[#00B4D8] text-5xl font-serif leading-none">
              “
            </div>

            <p className="text-[#03045E] text-xl md:text-2xl leading-relaxed mt-2">
              {student.review}
            </p>

            <div className="mt-8">

              <h3 className="text-[#03045E] font-bold text-lg">
                — {student.name}
              </h3>

              <p className="text-[#0077B6] font-semibold mt-1">
                {student.university}
              </p>

              <p className="text-[#5B6470] text-sm mt-1">
                {student.course}
              </p>

            </div>

          </div>


          {/* Dots */}

          <div className="flex items-center gap-3 mt-10">

            {students.map((_, index) => (

              <button
                key={index}
                onClick={() => setActiveStudent(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeStudent === index
                    ? "w-9 h-3 bg-[#0077B6]"
                    : "w-3 h-3 bg-gray-300 hover:bg-[#00B4D8]"
                }`}
              />

            ))}

          </div>


          {/* Button */}

          <button
            onClick={() => navigate("/login")}
            className="mt-10 bg-[#0077B6] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#03045E] transition shadow-md"
          >
            Explore Success Stories
          </button>

        </div>


        {/* ================= RIGHT ================= */}

        <div className="relative min-h-[500px] md:min-h-[620px] flex items-center justify-center">

          {/* Decorative Cyan Circle */}

          <div className="absolute right-[-100px] top-[-40px] w-[350px] h-[350px] bg-[#CAF0F8] rounded-full blur-[1px]" />


          {/* Blue Decorative Shape */}

          <div className="absolute right-[-30px] bottom-[80px] w-[250px] h-[150px] bg-[#0077B6] rounded-[80px_0_80px_0] rotate-[-12deg] opacity-80" />


          {/* Cyan Decorative Outline */}

          <div className="absolute right-[20px] bottom-[60px] w-[230px] h-[110px] border-[18px] border-[#00B4D8] rounded-[70px] rotate-[-12deg]" />


          {/* Main Image */}

          <div className="relative z-10 w-[280px] md:w-[390px] h-[390px] md:h-[520px] rounded-[30px] overflow-hidden shadow-2xl border-4 border-white">

            <img
              src={student.image}
              alt={student.name}
              className="w-full h-full object-cover"
            />

          </div>


          {/* Success Badge */}

          <div className="absolute z-20 bottom-8 left-4 md:left-8 w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#CAF0F8] flex items-center justify-center shadow-xl rotate-[-10deg]">

            <div className="text-center text-[#03045E]">

              <div className="text-3xl">
                🎓
              </div>

              <p className="font-bold text-xs md:text-sm uppercase tracking-wide mt-2">
                Dream
                <br />
                Destination
                <br />
                Achieved
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* Bottom Cyan Decorative Shape */}

      <div className="absolute bottom-[-180px] left-[-100px] w-[700px] h-[300px] bg-[#0077B6] rounded-[50%_50%_0_0]" />


      {/* Small Cyan Decoration */}

      <div className="absolute bottom-10 right-[15%] w-16 h-16 bg-[#00B4D8] rounded-full opacity-70" />

    </section>
  )
}

export default TestimonialsSection