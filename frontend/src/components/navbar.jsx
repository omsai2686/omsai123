import { useState } from "react"
import { Link } from "react-router-dom"

function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false)

  return (
    <nav className="flex items-center justify-between px-8 md:px-16 py-5 bg-[#F3F0EB] sticky top-0 z-50 border-b border-[#DED8C9]">

      {/* Logo */}
      <Link
        to="/"
        className="text-3xl font-extrabold tracking-tight text-[#03045E] transition"
      >
        <img
    src="/logo.png"
    alt="Globalyn"
    className="w-30 h-auto object-contain"
  />
        
      </Link>


      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-10">

        <Link
          to="/"
          className="text-[#03045E]  font-bold"
        >
          Home
        </Link>

        <a
          href="/#how-it-works"
          className="text-[#03045E]  font-bold"
        >
          How It Works
        </a>
 <Link
          to="/career-match"
          className="text-[#03045E]  font-bold "
        >
          What's Next?
        </Link>
        

        <Link
          to="/Destinations"
          className="text-[#03045E]  font-bold "
        >
          Explore Destinations
        </Link>

      </div>


      {/* Get Started Dropdown */}
      <div className="relative">

        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="bg-[#03045E]  text-white px-7 py-3 rounded-2xl font-semibold shadow-sm "
        >
          Get Started
        </button>


        {showDropdown && (

          <div className="absolute right-0 mt-3 bg-white border border-[#DED8C9] shadow-xl rounded-2xl w-56 p-3 flex flex-col gap-2 z-50">

            <Link
              to="/login"
              onClick={() => setShowDropdown(false)}
              className="px-4 py-3 rounded-xl text-[#26332B] font-medium hover:bg-[#F8F4EA] hover:text-[#E8752A] transition"
            >
              🎓 Join as Student
            </Link>

            <Link
              to="/MentorLogin"
              onClick={() => setShowDropdown(false)}
              className="px-4 py-3 rounded-xl text-[#26332B] font-medium hover:bg-[#F8F4EA] hover:text-[#E8752A] transition"
            >
              🤝 Join as Mentor
            </Link>

          </div>

        )}

      </div>

    </nav>
  )
}

export default Navbar