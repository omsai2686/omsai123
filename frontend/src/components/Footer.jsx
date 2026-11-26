function Footer() {
  return (
    <footer className="bg-[#F3F0EB] text-white px-8 md:px-16 py-20">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand */}
        <div>

          <img
  src="/logo.png"
  alt="Globalyn"
  className="w-44 h-auto object-contain"
/>

          <p className="text-[#03045E] mt-6 leading-relaxed">
            AI-powered study abroad ecosystem helping students
            navigate their global education journey from dreams to destinations.
          </p>

        </div>


        {/* Platform */}
        <div>

          <h2 className="text-xl font-semibold text-[#03045E]">
            Platform
          </h2>

          <div className="flex flex-col gap-4 mt-6 text-[#03045E]">

            <a
              href="#"
              className="hover:text-[#03045E] transition"
            >
              AdmitIQ
            </a>

            <a
              href="#"
              className="hover:text-[#03045E] transition"
            >
              ScholarHunt
            </a>

            <a
              href="#"
              className="hover:text-[#03045E] transition"
            >
              VisaReady
            </a>

            <a
              href="#"
              className="hover:text-[#03045E] transition"
            >
              AbroadBuddy
            </a>

          </div>

        </div>


        {/* Resources */}
        <div>

          <h2 className="text-xl font-semibold text-[#03045E]">
            Resources
          </h2>

          <div className="flex flex-col gap-4 mt-6 text-[#03045E]">

            <a
              href="#"
              className="hover:text-[#03045E] transition"
            >
              Universities
            </a>

            <a
              href="#"
              className="hover:text-[#03045E] transition"
            >
              Scholarships
            </a>

            <a
              href="#"
              className="hover:text-[#03045E] transition"
            >
              Roadmaps
            </a>

            <a
              href="#"
              className="hover:text-[#03045E] transition"
            >
              Communities
            </a>

          </div>

        </div>


        {/* Contact */}
        <div>

          <h2 className="text-xl font-semibold text-[#03045E]">
            Contact
          </h2>

          <div className="flex flex-col gap-4 mt-6 text-[#03045E]">

            <p>
              support@globalyn.com
            </p>

            <p>
              Mumbai, India
            </p>

            <p>
              +91 98765 43210
            </p>

          </div>

        </div>

      </div>


      {/* Bottom */}
      <div className="border-t border-[#3d604c] mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">

        <p className="text-[#03045E]">
          © 2026 Globalyn. All rights reserved.
        </p>

        <p className="text-[#03045E] mt-4 md:mt-0">
          From Dreams to Destinations ✈️
        </p>

      </div>

    </footer>
  )
}

export default Footer