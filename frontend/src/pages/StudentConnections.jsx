import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "../components/Sidebar";

const API_URL = "http://localhost:5000";

function StudentConnections() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("globalynUser") || "null");
  } catch (error) {
    console.error("Could not read user data:", error);
  }

  const userEmail = user?.email;

  useEffect(() => {
    async function loadRequests() {
      if (!userEmail) {
        setRequests([]);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);

        const response = await fetch(
          `${API_URL}/student-received-requests/${encodeURIComponent(userEmail)}`
        );

        if (!response.ok) {
          throw new Error("Could not fetch requests.");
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

    loadRequests();
  }, [userEmail]);

  async function updateRequestStatus(id, endpoint, action) {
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
        throw new Error(data.message || `Could not ${action} request.`);
      }

      alert(data.message || `Request ${action} successfully.`);

      setRequests((previousRequests) =>
        previousRequests.filter((request) => {
          const requestId = request.id || request._id;
          return requestId !== id;
        })
      );
    } catch (error) {
      console.error(`${action} request error:`, error);
      alert(error.message || `Something went wrong while trying to ${action} the request.`);
    } finally {
      setProcessingId(null);
    }
  }

  function acceptRequest(id) {
    updateRequestStatus(id, "accept-student-request", "accept");
  }

  function rejectRequest(id) {
    updateRequestStatus(id, "reject-student-request", "reject");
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
      <Sidebar />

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
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="flex h-9 min-w-9 items-center justify-center rounded-full bg-[#2563EB] px-3 font-bold text-white shadow-sm"
              >
                {requests.length}
              </motion.span>
            )}
          </div>

          <p className="mt-3 text-lg text-gray-500">
            Manage connection requests from students in your global network.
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
              <p className="font-medium text-[#1E3A8A]">Loading requests...</p>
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

                  <p className="mx-auto mt-3 max-w-md text-gray-500">
                    When students send you a connection request, it will appear here.
                  </p>
                </motion.div>
              ) : (
                requests.map((request) => {
                  const requestId = request.id || request._id;
                  const studentName =
                    request.name ||
                    request.studentName ||
                    request.senderName ||
                    request.fromName ||
                    "Student";

                  const studentEmail =
                    request.email ||
                    request.studentEmail ||
                    request.senderEmail ||
                    request.fromEmail ||
                    "";

                  const university =
                    request.university ||
                    request.college ||
                    request.institution ||
                    "";

                  const isProcessing = processingId === requestId;

                  return (
                    <motion.article
                      key={requestId}
                      variants={cardVariants}
                      layout
                      exit="exit"
                      className="rounded-3xl border border-[#BFDBFE] bg-white p-6 shadow-sm md:p-7"
                    >
                      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-4">
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#DBEAFE] flex items-center justify-center text-xl font-bold text-[#1D4ED8]">
  {request.profilePhoto ? (
    <img
      src={request.profilePhoto}
      alt={studentName}
      className="h-full w-full object-cover"
    />
  ) : (
    studentName.charAt(0).toUpperCase()
  )}
</div>

                          <div>
                            <h2 className="text-xl font-bold text-[#1E3A8A]">
                              {studentName}
                            </h2>

                            {studentEmail && (
                              <p className="mt-1 text-sm text-gray-500">
                                {studentEmail}
                              </p>
                            )}

                            {university && (
                              <p className="mt-1 text-sm font-medium text-[#3B82F6]">
                                {university}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => acceptRequest(requestId)}
                            disabled={isProcessing}
                            className="rounded-xl bg-[#2563EB] px-5 py-2.5 font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isProcessing ? "Please wait..." : "Accept"}
                          </button>

                          <button
                            type="button"
                            onClick={() => rejectRequest(requestId)}
                            disabled={isProcessing}
                            className="rounded-xl border border-red-200 bg-red-50 px-5 py-2.5 font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            Reject
                          </button>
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

export default StudentConnections;