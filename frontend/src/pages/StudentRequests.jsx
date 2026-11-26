import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "../components/Sidebar";

const API_URL = "http://localhost:5000";

function StudentRequests() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  let mentor = null;

  try {
    mentor = JSON.parse(localStorage.getItem("mentorUser") || "null");
  } catch (error) {
    console.error("Could not read mentor data:", error);
  }

  const mentorEmail = mentor?.email;

  useEffect(() => {
    async function getStudentRequests() {
      if (!mentorEmail) {
        setRequests([]);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);

        const response = await fetch(
          `${API_URL}/mentor-requests/${encodeURIComponent(mentorEmail)}`
        );

        if (!response.ok) {
          throw new Error("Could not fetch student requests.");
        }

        const data = await response.json();
        setRequests(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching student requests:", error);
        setRequests([]);
      } finally {
        setIsLoading(false);
      }
    }

    getStudentRequests();
  }, [mentorEmail]);

  async function updateRequest(id, endpoint, action) {
    try {
      setProcessingId(id);

      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          requestId: id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Could not ${action} the request.`);
      }

      alert(data.message || `Request ${action} successfully.`);

      setRequests((previousRequests) =>
        previousRequests.filter((request) => (request.id || request._id) !== id)
      );
    } catch (error) {
      console.error(`${action} request error:`, error);
      alert(error.message || `Something went wrong while trying to ${action} the request.`);
    } finally {
      setProcessingId(null);
    }
  }

  function acceptRequest(id) {
    updateRequest(id, "accept-request", "accept");
  }

  function rejectRequest(id) {
    updateRequest(id, "reject-request", "reject");
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.97,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.45,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      x: 80,
      scale: 0.95,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className="flex min-h-screen bg-[#EFF6FF]">
      

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-1 p-6 md:p-10"
      >
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold tracking-widest text-[#3B82F6]">
            ABROADBUDDY
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <h1 className="text-4xl font-bold text-[#1E3A8A] md:text-5xl">
              Student Requests
            </h1>

            {requests.length > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="flex h-9 min-w-9 items-center justify-center rounded-full bg-[#2563EB] px-3 font-bold text-white shadow-sm"
              >
                {requests.length}
              </motion.div>
            )}
          </div>

          <p className="mt-3 text-lg text-gray-500">
            Manage incoming mentorship requests from students.
          </p>
        </motion.header>

        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-10 max-w-4xl space-y-5"
        >
          {isLoading ? (
            <div className="rounded-3xl border border-[#BFDBFE] bg-white p-10 text-center shadow-sm">
              <p className="font-semibold text-[#1E3A8A]">
                Loading student requests...
              </p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {requests.length === 0 ? (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rounded-3xl border border-[#BFDBFE] bg-white p-10 text-center shadow-sm"
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#DBEAFE] text-4xl"
                  >
                    📭
                  </motion.div>

                  <h2 className="mt-6 text-2xl font-bold text-[#1E3A8A]">
                    No pending requests
                  </h2>

                  <p className="mt-2 text-gray-500">
                    New mentorship requests from students will appear here.
                  </p>
                </motion.div>
              ) : (
                requests.map((request) => {
                  const requestId = request.id || request._id;
                  const studentName =
                    request.studentName ||
                    request.name ||
                    request.senderName ||
                    "Student";

                  const studentEmail =
                    request.studentEmail ||
                    request.email ||
                    request.senderEmail ||
                    "";

                  const profilePhoto =
                    request.profilePhoto ||
                    request.studentProfilePhoto ||
                    request.image ||
                    "";

                  const isProcessing = processingId === requestId;

                  return (
                    <motion.article
                      key={requestId}
                      layout
                      variants={cardVariants}
                      exit="exit"
                      whileHover={{ y: -4, scale: 1.005 }}
                      transition={{
                        type: "spring",
                        stiffness: 250,
                        damping: 20,
                      }}
                      className="rounded-3xl border border-[#BFDBFE] bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:p-7"
                    >
                      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-5">
                          <motion.div
                            whileHover={{ scale: 1.08, rotate: 3 }}
                            transition={{ type: "spring", stiffness: 250 }}
                            className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#DBEAFE] ring-4 ring-[#EFF6FF]"
                          >
                            {profilePhoto ? (
                              <img
                                src={profilePhoto}
                                alt={studentName}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span className="text-3xl">👨‍🎓</span>
                            )}
                          </motion.div>

                          <div>
                            <h2 className="text-xl font-bold text-[#1E3A8A] md:text-2xl">
                              {studentName}
                            </h2>

                            {studentEmail && (
                              <p className="mt-1 break-all text-gray-500">
                                {studentEmail}
                              </p>
                            )}

                            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1 text-sm font-medium text-[#2563EB]">
                              <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                              Wants to connect
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3 md:min-w-[240px]">
                          <motion.button
                            type="button"
                            onClick={() => acceptRequest(requestId)}
                            disabled={isProcessing}
                            whileHover={!isProcessing ? { scale: 1.04, y: -2 } : {}}
                            whileTap={!isProcessing ? { scale: 0.96 } : {}}
                            className="flex-1 rounded-2xl bg-[#2563EB] px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#1E3A8A] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isProcessing ? "Please wait..." : "Accept"}
                          </motion.button>

                          <motion.button
                            type="button"
                            onClick={() => rejectRequest(requestId)}
                            disabled={isProcessing}
                            whileHover={!isProcessing ? { scale: 1.04, y: -2 } : {}}
                            whileTap={!isProcessing ? { scale: 0.96 } : {}}
                            className="flex-1 rounded-2xl border-2 border-[#BFDBFE] bg-white px-5 py-3 font-semibold text-[#1E3A8A] transition hover:border-[#3B82F6] hover:bg-[#EFF6FF] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            Reject
                          </motion.button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })
              )}
            </AnimatePresence>
          )}
        </motion.section>
      </motion.main>
    </div>
  );
}

export default StudentRequests;