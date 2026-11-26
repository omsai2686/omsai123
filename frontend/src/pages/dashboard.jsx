import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("globalynUser"))
  );

  const [savedScholarships, setSavedScholarships] = useState([]);
  const [savedUniversities, setSavedUniversities] = useState([]);
  const [savedAccommodations, setSavedAccommodations] = useState([]);

  // -------------------------
  // Fetch Fresh User Data
  // -------------------------

  useEffect(() => {
    if (!user?.email) return;

    fetch(`http://localhost:5000/user/${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Fresh user from DB:", data);

        setUser(data);

        const scholarships = JSON.parse(
          data.savedScholarships || "[]"
        );

        const universities = JSON.parse(
          data.savedUniversities || "[]"
        );

        const accommodations = JSON.parse(
          data.savedAccommodations || "[]"
        );

        setSavedScholarships(scholarships);
        setSavedUniversities(universities);
        setSavedAccommodations(accommodations);

        localStorage.setItem(
          "globalynUser",
          JSON.stringify(data)
        );
      })
      .catch((error) => {
        console.error("Failed to fetch user:", error);
      });
  }, []);

  // -------------------------
  // Logout
  // -------------------------

  const handleLogout = () => {
    localStorage.removeItem("globalynUser");
    navigate("/login");
  };

  // -------------------------
  // Remove Scholarship
  // -------------------------

  const removeScholarship = async (index) => {
    const response = await fetch(
      "http://localhost:5000/remove-scholarship",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user.email,
          index,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);

    const updatedScholarships =
      savedScholarships.filter((_, i) => i !== index);

    user.savedScholarships =
      JSON.stringify(updatedScholarships);

    localStorage.setItem(
      "globalynUser",
      JSON.stringify(user)
    );

    window.location.reload();
  };

  // -------------------------
  // Remove University
  // -------------------------

  const removeUniversity = async (index) => {
    const response = await fetch(
      "http://localhost:5000/remove-university",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user.email,
          index,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);

    const updatedUniversities =
      savedUniversities.filter((_, i) => i !== index);

    user.savedUniversities =
      JSON.stringify(updatedUniversities);

    localStorage.setItem(
      "globalynUser",
      JSON.stringify(user)
    );

    window.location.reload();
  };

  // -------------------------
  // Remove Accommodation
  // -------------------------

  const removeAccommodation = async (index) => {
    const response = await fetch(
      "http://localhost:5000/remove-accommodation",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user.email,
          index,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);

    const updatedAccommodations =
      savedAccommodations.filter(
        (_, i) => i !== index
      );

    user.savedAccommodations =
      JSON.stringify(updatedAccommodations);

    localStorage.setItem(
      "globalynUser",
      JSON.stringify(user)
    );

    window.location.reload();
  };

  // -------------------------
  // Progress Calculation
  // -------------------------
const STEP_PROGRESS = 100 / 7;
  let progress = 0;

  // 1.Profile Complete
  const profileCompleted =
  user?.name &&
  user?.cgpa &&
  user?.ieltsScore &&
  user?.preferredCountry;

if (profileCompleted) {
  progress += STEP_PROGRESS;
}

  // 2. AdmitIQ
  const admitIQDone =
  localStorage.getItem("admitIQResult");

if (admitIQDone) {
  progress += STEP_PROGRESS;
}

// Step 3: Scholarship
if (savedScholarships.length > 0) {
  progress += STEP_PROGRESS;
}

  // Step 4: VisaReady
const visaReadyDone =
  localStorage.getItem("visaChecklistCompleted");

if (visaReadyDone) {
  progress += STEP_PROGRESS;
}

  // Step 5: Accommodation
if (savedAccommodations.length > 0) {
  progress += STEP_PROGRESS;
}

// Step 6: University
if (savedUniversities.length > 0) {
  progress += STEP_PROGRESS;
}

// Step 7: AbroadBuddy Connection
const connectionDone =
  localStorage.getItem("abroadBuddyConnected");

if (connectionDone) {
  progress += STEP_PROGRESS;
}

// Avoid decimal values like 85.714285
progress = Math.round(progress);

  // -------------------------
  // Animation Variants
  // -------------------------

  const pageVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  const sidebarVariants = {
    hidden: {
      opacity: 0,
      x: -35,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-[#F5F0E8] flex"
    >

      {/* ================= SIDEBAR ================= */}

      <motion.div
        variants={sidebarVariants}
        initial="hidden"
        animate="visible"
        className="w-72 bg-[#FFFCF7] p-8 shadow-lg flex flex-col gap-4 border-r border-[#E5DCCF]"
      >

        {/* Logo */}

        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-[#03045E] mb-10"
        >
          Globalyn
        </motion.h1>

        {/* Dashboard */}

        <motion.div
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            to="/dashboard"
            className="block bg-[#0077B6] text-white px-5 py-4 rounded-2xl text-left font-semibold shadow-md hover:bg-[#006494] transition"
          >
            Dashboard
          </Link>
        </motion.div>

        {/* Profile */}

        <motion.div
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            to="/profile"
            className="block text-[#03045E] hover:bg-[#F5F0E8] px-5 py-4 rounded-2xl transition font-medium"
          >
            Profile
          </Link>
        </motion.div>

        {/* Resources */}

        <motion.div
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            to="/applications"
            className="block text-[#03045E] hover:bg-[#F5F0E8] px-5 py-4 rounded-2xl transition font-medium"
          >
            Resources
          </Link>
        </motion.div>

        {/* AdmitIQ */}

        <motion.div
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            to="/admitiq"
            className="block text-[#03045E] hover:bg-[#F5F0E8] px-5 py-4 rounded-2xl transition font-medium"
          >
            AdmitIQ
          </Link>
        </motion.div>

        {/* ScholarHunt */}

        <motion.div
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            to="/scholarhunt"
            className="block text-[#03045E] hover:bg-[#F5F0E8] px-5 py-4 rounded-2xl transition font-medium"
          >
            ScholarHunt
          </Link>
        </motion.div>

        {/* VisaReady */}

        <motion.div
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            to="/visaready"
            className="block text-[#03045E] hover:bg-[#F5F0E8] px-5 py-4 rounded-2xl transition font-medium"
          >
            VisaReady
          </Link>
        </motion.div>

        {/* AbroadBuddy */}

        <motion.div
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            to="/mentors"
            className="block text-[#03045E] hover:bg-[#F5F0E8] px-5 py-4 rounded-2xl transition font-medium"
          >
            AbroadBuddy
          </Link>
        </motion.div>

        {/* Logout */}

        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.97,
          }}
          onClick={handleLogout}
          className="mt-2 bg-[#EDE4D8] text-[#03045E] px-5 py-4 rounded-2xl transition font-semibold hover:bg-[#E2D5C5]"
        >
          Logout
        </motion.button>

      </motion.div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="flex-1 p-8 md:p-12 overflow-y-auto">

        {/* ================= TOP SECTION ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: -25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.15,
          }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center"
        >

          <div>

            <p className="text-[#0077B6] font-semibold mb-2 tracking-wide">
              STUDENT DASHBOARD
            </p>

            <h1 className="text-4xl font-bold text-[#03045E]">
              Welcome Back {user?.name} 👋
            </h1>

            <p className="text-[#6B6258] mt-3">
              Track your complete study abroad journey.
            </p>

          </div>

        </motion.div>

        {/* ================= STATS ================= */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
        >

          {/* Scholarships */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="bg-[#FFFCF7] p-6 rounded-3xl shadow-sm border border-[#E5DCCF] hover:shadow-xl transition"
          >

            <p className="text-[#6B6258]">
              Scholarships
            </p>

            <h2 className="text-4xl font-bold text-[#0077B6] mt-4">
              {savedScholarships.length}
            </h2>

          </motion.div>

          {/* Deadlines */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="bg-[#FFFCF7] p-6 rounded-3xl shadow-sm border border-[#E5DCCF] hover:shadow-xl transition"
          >

            <p className="text-[#6B6258]">
              Deadlines
            </p>

            <h2 className="text-4xl font-bold text-[#0077B6] mt-4">
              {savedScholarships.length}
            </h2>

          </motion.div>

          {/* Universities */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="bg-[#FFFCF7] p-6 rounded-3xl shadow-sm border border-[#E5DCCF] hover:shadow-xl transition"
          >

            <p className="text-[#6B6258]">
              Universities
            </p>

            <h2 className="text-4xl font-bold text-[#0077B6] mt-4">
              {savedUniversities.length}
            </h2>

          </motion.div>

          {/* Progress */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="bg-[#0077B6] p-6 rounded-3xl shadow-lg text-white"
          >

            <p className="text-[#DDEEF2]">
              Progress
            </p>

            <h2 className="text-4xl font-bold mt-4">
              {progress}%
            </h2>

          </motion.div>

        </motion.div>

        {/* ================= PROGRESS BAR ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: 0.55,
          }}
          className="bg-[#FFFCF7] p-7 rounded-3xl shadow-sm border border-[#E5DCCF] mt-8"
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-xl font-bold text-[#03045E]">
                Your Journey Progress
              </h2>

              <p className="text-[#6B6258] mt-1">
                Complete each step to move closer to your dream destination.
              </p>

            </div>

            <span className="text-[#0077B6] font-bold text-xl">
              {progress}%
            </span>

          </div>

          <div className="w-full bg-[#EDE4D8] rounded-full h-4 mt-6 overflow-hidden">

            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 1.2,
                delay: 0.6,
                ease: "easeOut",
              }}
              className="bg-[#0077B6] h-4 rounded-full"
            />

          </div>

        </motion.div>

        {/* ================= SAVED SCHOLARSHIPS ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-16"
        >

          <div className="flex items-center justify-between">

            <h2 className="text-3xl font-bold text-[#03045E]">
              Saved Scholarships
            </h2>

            <Link
              to="/scholarhunt"
              className="text-[#0077B6] font-semibold hover:text-[#005F8A] transition"
            >
              Explore →
            </Link>

          </div>

          {savedScholarships.length === 0 ? (

            <motion.div
              whileHover={{
                y: -3,
              }}
              className="bg-[#FFFCF7] p-8 rounded-3xl shadow-sm border border-[#E5DCCF] mt-6"
            >

              <p className="text-[#6B6258]">
                No scholarships saved yet.
              </p>

              <Link
                to="/scholarhunt"
                className="inline-block mt-4 bg-[#EDE4D8] text-[#0077B6] px-5 py-3 rounded-xl font-medium hover:bg-[#E2D5C5] transition"
              >
                Find Scholarships
              </Link>

            </motion.div>

          ) : (

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"
            >

              {savedScholarships.map((item, index) => (

                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{
                    y: -6,
                    scale: 1.01,
                  }}
                  className="bg-[#FFFCF7] p-6 rounded-3xl shadow-sm border border-[#E5DCCF] hover:shadow-xl transition"
                >

                  <h3 className="text-xl font-bold text-[#03045E]">
                    {item.name}
                  </h3>

                  <p className="text-[#0077B6] mt-2 font-medium">
                    {item.country}
                  </p>

                  <p className="text-[#514A43] mt-2">
                    {item.amount}
                  </p>

                  <p className="mt-2 text-[#0077B6] font-medium">
                    Deadline: {item.deadline}
                  </p>

                  <motion.button
                    whileHover={{
                      scale: 1.04,
                    }}
                    whileTap={{
                      scale: 0.96,
                    }}
                    onClick={() =>
                      removeScholarship(index)
                    }
                    className="mt-4 bg-[#03045E] text-white px-4 py-2 rounded-xl hover:bg-[#0077B6] transition"
                  >
                    Remove
                  </motion.button>

                </motion.div>

              ))}

            </motion.div>

          )}

        </motion.div>

        {/* ================= SAVED UNIVERSITIES ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-16"
        >

          <div className="flex items-center justify-between">

            <h2 className="text-3xl font-bold text-[#03045E]">
              Saved Universities
            </h2>

            <Link
              to="/admitiq"
              className="text-[#0077B6] font-semibold hover:text-[#005F8A] transition"
            >
              Explore →
            </Link>

          </div>

          {savedUniversities.length === 0 ? (

            <motion.div
              whileHover={{
                y: -3,
              }}
              className="bg-[#FFFCF7] p-8 rounded-3xl shadow-sm border border-[#E5DCCF] mt-6"
            >

              <p className="text-[#6B6258]">
                No universities saved yet.
              </p>

              <Link
                to="/Destinations"
                className="inline-block mt-4 bg-[#EDE4D8] text-[#0077B6] px-5 py-3 rounded-xl font-medium hover:bg-[#E2D5C5] transition"
              >
                Explore Universities
              </Link>

            </motion.div>

          ) : (

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"
            >

              {savedUniversities.map((uni, index) => (

                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{
                    y: -6,
                    scale: 1.01,
                  }}
                  className="bg-[#FFFCF7] p-6 rounded-3xl shadow-sm border border-[#E5DCCF] hover:shadow-xl transition"
                >

                  <h3 className="text-xl font-bold text-[#03045E]">
                    {uni}
                  </h3>

                  <motion.button
                    whileHover={{
                      scale: 1.04,
                    }}
                    whileTap={{
                      scale: 0.96,
                    }}
                    onClick={() =>
                      removeUniversity(index)
                    }
                    className="mt-4 bg-[#03045E] text-white px-4 py-2 rounded-xl hover:bg-[#0077B6] transition"
                  >
                    Remove
                  </motion.button>

                </motion.div>

              ))}

            </motion.div>

          )}

        </motion.div>

        {/* ================= SAVED ACCOMMODATIONS ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-16 pb-10"
        >

          <div className="flex items-center justify-between">

            <h2 className="text-3xl font-bold text-[#03045E]">
              Saved Accommodations
            </h2>

            <Link
              to="/resources/accommodations"
              className="text-[#0077B6] font-semibold hover:text-[#005F8A] transition"
            >
              Explore →
            </Link>

          </div>

          {savedAccommodations.length === 0 ? (

            <motion.div
              whileHover={{
                y: -3,
              }}
              className="bg-[#FFFCF7] p-8 rounded-3xl shadow-sm border border-[#E5DCCF] mt-6"
            >

              <p className="text-[#6B6258]">
                No accommodations saved yet.
              </p>

              <Link
                to="/resources/accommodations"
                className="inline-block mt-4 bg-[#EDE4D8] text-[#0077B6] px-5 py-3 rounded-xl font-medium hover:bg-[#E2D5C5] transition"
              >
                Find Accommodation
              </Link>

            </motion.div>

          ) : (

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"
            >

              {savedAccommodations.map(
                (accommodation, index) => (

                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{
                      y: -6,
                      scale: 1.01,
                    }}
                    className="bg-[#FFFCF7] p-6 rounded-3xl shadow-sm border border-[#E5DCCF] hover:shadow-xl transition"
                  >

                    <h3 className="text-xl font-bold text-[#03045E]">
                      {accommodation.name}
                    </h3>

                    <p className="text-[#0077B6] mt-2 font-medium">
                      {accommodation.city}
                    </p>

                    <p className="text-[#6B6258] mt-2">
                      {accommodation.type}
                    </p>

                    <p className="text-[#514A43] mt-2">
                      {accommodation.price}
                    </p>

                    <motion.button
                      whileHover={{
                        scale: 1.04,
                      }}
                      whileTap={{
                        scale: 0.96,
                      }}
                      onClick={() =>
                        removeAccommodation(index)
                      }
                      className="mt-4 bg-[#03045E] text-white px-4 py-2 rounded-xl hover:bg-[#0077B6] transition"
                    >
                      Remove
                    </motion.button>

                  </motion.div>

                )
              )}

            </motion.div>

          )}

        </motion.div>

      </div>

    </motion.div>
  );
}

export default Dashboard;