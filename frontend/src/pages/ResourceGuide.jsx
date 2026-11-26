import { useParams, Link } from "react-router-dom"

function ResourceGuide() {

  const { slug } = useParams()

  const guides = {

    "ielts-preparation": {
      icon: "🎯",
      title: "IELTS Preparation",
      intro:
        "Prepare confidently for your IELTS exam with a structured approach and practical strategies.",
      sections: [
        {
          title: "Understand the IELTS Structure",
          text:
            "IELTS consists of four sections: Listening, Reading, Writing and Speaking. Understanding the format of each section helps you manage your preparation effectively."
        },
        {
          title: "Improve Your English Skills",
          text:
            "Read English articles, listen to podcasts, watch educational videos and practice speaking regularly to improve your vocabulary, grammar and communication skills."
        },
        {
          title: "Practice with Mock Tests",
          text:
            "Take regular mock tests to understand your current level, identify weak areas and improve your time management."
        },
        {
          title: "Improve Your Score",
          text:
            "Focus on your weakest section and practice consistently. Learn how to structure writing tasks and answer speaking questions clearly."
        }
      ]
    },

    "sop-guidelines": {
      icon: "📝",
      title: "SOP Guidelines",
      intro:
        "A strong Statement of Purpose helps universities understand your academic journey, goals and motivation.",
      sections: [
        {
          title: "Introduce Yourself",
          text:
            "Begin with a clear introduction explaining your academic background and your interest in the chosen field."
        },
        {
          title: "Explain Your Motivation",
          text:
            "Describe why you selected the course and how it connects with your career goals."
        },
        {
          title: "Show Your Strengths",
          text:
            "Mention relevant projects, achievements, internships, skills and experiences that demonstrate your potential."
        },
        {
          title: "Keep It Genuine",
          text:
            "Avoid copying templates. Your SOP should reflect your own experiences, personality and future ambitions."
        }
      ]
    },

    

    
    "accommodation-guide": {
      icon: "🏠",
      title: "Accommodation Guide",
      intro:
        "Learn about student accommodation options and how to choose the right place to live abroad.",
      sections: [
        {
          title: "University Accommodation",
          text:
            "Many universities offer student residences that provide convenient access to campus and student facilities."
        },
        {
          title: "Private Accommodation",
          text:
            "Students can also choose private apartments, shared housing or purpose-built student accommodation."
        },
        {
          title: "Compare Costs",
          text:
            "Consider rent, utilities, transportation, food and other living expenses before making a decision."
        },
        {
          title: "Choose Your Location",
          text:
            "Look for safe and convenient locations with access to your university, public transport and essential services."
        }
      ]
    },

    "part-time-work-guide": {
      icon: "💼",
      title: "Part-Time Work Guide",
      intro:
        "Understand how international students can explore part-time work opportunities while studying abroad.",
      sections: [
        {
          title: "Understand Work Rules",
          text:
            "Work permissions and restrictions vary by country, so always check the current rules applicable to international students."
        },
        {
          title: "Explore Opportunities",
          text:
            "Students can explore campus jobs, retail, hospitality, tutoring and other suitable opportunities."
        },
        {
          title: "Balance Work and Study",
          text:
            "Your education should remain the priority. Create a schedule that allows you to manage both responsibilities."
        },
        {
          title: "Build Experience",
          text:
            "Part-time work can help students develop communication, teamwork and professional skills."
        }
      ]
    },

    

    

  }

  const guide = guides[slug]

  if (!guide) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Guide Not Found
          </h1>

          <Link
            to="/applications"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            Back to Resources
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 md:p-12">

      {/* Back Button */}
      <Link
        to="/applications"
        className="text-blue-600 font-semibold hover:underline"
      >
        ← Back to Resources
      </Link>

      {/* Header */}
      <div className="max-w-5xl mx-auto mt-10">

        <div className="bg-white rounded-[40px] p-10 md:p-14 shadow-sm">

          <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-5xl">
            {guide.icon}
          </div>

          <p className="text-blue-600 font-semibold mt-8">
            STUDY ABROAD RESOURCE
          </p>

          <h1 className="text-5xl font-bold text-gray-900 mt-4">
            {guide.title}
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed max-w-3xl">
            {guide.intro}
          </p>

        </div>


        {/* Guide Sections */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          {guide.sections.map((section, index) => (

            <div
              key={index}
              className="bg-white rounded-[32px] p-8 shadow-sm"
            >

              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
                {index + 1}
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-6">
                {section.title}
              </h2>

              <p className="text-gray-600 mt-4 leading-relaxed">
                {section.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default ResourceGuide