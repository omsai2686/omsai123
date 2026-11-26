function DashboardPreview() {
  return (
    <section className="px-8 md:px-16 py-28 bg-white">

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto">

        <p className="text-blue-600 font-semibold">
          SMART DASHBOARD
        </p>

        <h1 className="text-5xl font-bold text-gray-900 mt-4">
          Everything organized in one place.
        </h1>

        <p className="text-gray-600 mt-6 text-lg leading-relaxed">
          Track applications, scholarships, deadlines,
          roadmap progress and visa preparation from a centralized dashboard.
        </p>

      </div>

      {/* Dashboard Mockup */}
      <div className="mt-20 bg-blue-50 rounded-[40px] p-10 shadow-inner">

        <div className="bg-white rounded-[30px] shadow-xl p-8">

          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-blue-100 p-6 rounded-3xl">
              <p className="text-gray-600">
                Applications
              </p>

              <h2 className="text-4xl font-bold text-gray-900 mt-4">
                5
              </h2>
            </div>

            <div className="bg-purple-100 p-6 rounded-3xl">
              <p className="text-gray-600">
                Scholarships
              </p>

              <h2 className="text-4xl font-bold text-gray-900 mt-4">
                12
              </h2>
            </div>

            <div className="bg-orange-100 p-6 rounded-3xl">
              <p className="text-gray-600">
                Progress
              </p>

              <h2 className="text-4xl font-bold text-gray-900 mt-4">
                68%
              </h2>
            </div>

          </div>

          {/* Timeline */}
          <div className="mt-10 bg-gray-50 rounded-3xl p-8">

            <h2 className="text-2xl font-semibold text-gray-900">
              Student Timeline
            </h2>

            <div className="mt-8 flex flex-col gap-6">

              <div className="flex items-center gap-4">
                <div className="w-5 h-5 bg-green-500 rounded-full"></div>
                <p>IELTS Preparation Completed</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-5 h-5 bg-green-500 rounded-full"></div>
                <p>University Shortlisting Completed</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-5 h-5 bg-yellow-400 rounded-full"></div>
                <p>Applications In Progress</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
                <p>Visa Process Pending</p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default DashboardPreview