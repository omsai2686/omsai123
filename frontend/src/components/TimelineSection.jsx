function TimelineSection() {

  const steps = [
    {
      title: "Profile Setup",
      description: "Build your personalized study abroad profile."
    },

    {
      title: "University Match",
      description: "Get AI-powered university recommendations."
    },

    {
      title: "Scholarship Discovery",
      description: "Find scholarships based on eligibility and goals."
    },

    {
      title: "Applications",
      description: "Track deadlines and manage submissions."
    },

    {
      title: "Visa Preparation",
      description: "Prepare documents and interview guidance."
    },

    {
      title: "Fly Abroad",
      description: "Complete your journey confidently."
    }
  ]

  return (
    <section className="px-8 md:px-16 py-28 bg-blue-50">

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto">

        <p className="text-blue-600 font-semibold">
          YOUR GLOBAL JOURNEY
        </p>

        <h1 className="text-5xl font-bold text-gray-900 mt-4">
          A roadmap that walks beside you.
        </h1>

        <p className="text-gray-600 mt-6 text-lg leading-relaxed">
          Globalyn guides students through every stage of studying abroad —
          from planning and applications to visas and settling overseas.
        </p>

      </div>

      {/* Timeline */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">

        {steps.map((step, index) => (

          <div
            key={index}
            className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition"
          >

            {/* Number */}
            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
              {index + 1}
            </div>

            {/* Content */}
            <h2 className="text-2xl font-semibold text-gray-900 mt-8">
              {step.title}
            </h2>

            <p className="text-gray-600 mt-4 leading-relaxed">
              {step.description}
            </p>

          </div>

        ))}

      </div>

    </section>
  )
}

export default TimelineSection