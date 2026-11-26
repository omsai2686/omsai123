import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { io } from "socket.io-client";

const API_URL = "http://localhost:5000";

function Sidebar() {
  const location = useLocation();

  const [requestCount, setRequestCount] = useState(0);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  // =========================================
  // GET LOGGED-IN STUDENT
  // =========================================

  let user = null;

  try {
    user = JSON.parse(
      localStorage.getItem("globalynUser") || "null"
    );
  } catch (error) {
    console.error("Could not read student data:", error);
  }

  const userEmail = user?.email;

  // =========================================
  // LOAD PENDING REQUESTS
  // =========================================

  const loadRequestCount = async () => {
    if (!userEmail) {
      setRequestCount(0);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/student-received-requests/${encodeURIComponent(
          userEmail
        )}`
      );

      if (!response.ok) {
        throw new Error("Could not fetch requests");
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setRequestCount(data.length);
      } else {
        setRequestCount(0);
      }
    } catch (error) {
      console.error(
        "Sidebar request count error:",
        error
      );

      setRequestCount(0);
    }
  };

  // =========================================
  // LOAD REQUEST COUNT
  // =========================================

  useEffect(() => {
    loadRequestCount();

    // Refresh request count every 5 seconds
    const interval = setInterval(() => {
      loadRequestCount();
    }, 5000);

    return () => clearInterval(interval);
  }, [userEmail]);

  // =========================================
  // MESSAGE NOTIFICATION
  // =========================================

  useEffect(() => {
    if (!userEmail) return;

    // Check previously saved notification
    const savedNotification =
      localStorage.getItem("studentNewMessage");

    if (savedNotification === "true") {
      setHasNewMessage(true);
    }

    // Create Socket.IO connection
    const socket = io(API_URL);

    // =========================================
    // RECEIVE NEW MESSAGE
    // =========================================

    const handleReceiveMessage = (data) => {
      if (!data) return;

      const receiverEmail =
        data.receiverEmail;

      // Only show notification if message
      // belongs to the logged-in student
      if (
        receiverEmail &&
        receiverEmail.toLowerCase() ===
          userEmail.toLowerCase()
      ) {
        setHasNewMessage(true);

        localStorage.setItem(
          "studentNewMessage",
          "true"
        );
      }
    };

    socket.on(
      "receive_message",
      handleReceiveMessage
    );

    return () => {
      socket.off(
        "receive_message",
        handleReceiveMessage
      );

      socket.disconnect();
    };
  }, [userEmail]);

  // =========================================
  // CLEAR MESSAGE NOTIFICATION
  // WHEN INBOX IS OPENED
  // =========================================

  useEffect(() => {
    if (location.pathname === "/inbox") {
      setHasNewMessage(false);

      localStorage.removeItem(
        "studentNewMessage"
      );
    }
  }, [location.pathname]);

  // =========================================
  // REQUEST PAGE OPEN
  // REFRESH REQUEST COUNT
  // =========================================

  useEffect(() => {
    if (location.pathname === "/student-connections") {
      loadRequestCount();
    }
  }, [location.pathname]);

  // =========================================
  // BADGE STYLE
  // =========================================

  const badgeClass =
    "ml-auto flex h-6 min-w-6 items-center justify-center rounded-full bg-[#2563EB] px-2 text-xs font-bold text-white shadow-sm";

  return (
    <div className="w-64 min-h-screen bg-white shadow-sm p-6">

      {/* =========================================
          LOGO
      ========================================= */}

      <h1 className="text-3xl font-bold text-[#1E3A8A]">
        AbroadBuddy
      </h1>

      {/* =========================================
          NAVIGATION
      ========================================= */}

      <div className="mt-10 flex flex-col gap-3">

        {/* =====================================
            MENTORS
        ===================================== */}

        <Link
          to="/mentors"
          className="
            flex
            items-center
            p-3
            rounded-xl
            text-[#1E3A8A]
            hover:bg-[#EFF6FF]
            hover:text-[#2563EB]
            transition
          "
        >
          <span className="text-xl">
            👨‍🏫
          </span>

          <span className="ml-3">
            Mentors
          </span>
        </Link>

        {/* =====================================
            STUDENTS
        ===================================== */}

        <Link
          to="/students"
          className="
            flex
            items-center
            p-3
            rounded-xl
            text-[#1E3A8A]
            hover:bg-[#EFF6FF]
            hover:text-[#2563EB]
            transition
          "
        >
          <span className="text-xl">
            👨‍🎓
          </span>

          <span className="ml-3">
            Students
          </span>
        </Link>

        {/* =====================================
            REQUESTS
        ===================================== */}

        <Link
          to="/student-connections"
          className="
            flex
            items-center
            p-3
            rounded-xl
            text-[#1E3A8A]
            hover:bg-[#EFF6FF]
            hover:text-[#2563EB]
            transition
          "
        >
          <span className="text-xl">
            📬
          </span>

          <span className="ml-3">
            Requests
          </span>

          {/* REQUEST COUNT */}

          {requestCount > 0 && (
            <span className={badgeClass}>
              {requestCount}
            </span>
          )}
        </Link>

        {/* =====================================
            INBOX
        ===================================== */}

        <Link
          to="/inbox"
          className="
            flex
            items-center
            p-3
            rounded-xl
            text-[#1E3A8A]
            hover:bg-[#EFF6FF]
            hover:text-[#2563EB]
            transition
          "
        >
          <span className="text-xl">
            📥
          </span>

          <span className="ml-3">
            Inbox
          </span>

          


          {/* NEW MESSAGE DOT */}

          {hasNewMessage && (
            <span
              className="
                ml-auto
                w-3
                h-3
                rounded-full
                bg-[#2563EB]
                animate-pulse
                shadow-sm
              "
            />
          )}
        </Link>
<Link
  to="/dashboard"
  className="
    flex
    items-center
    p-3
    rounded-xl
    text-[#1E3A8A]
    hover:bg-[#EFF6FF]
    hover:text-[#2563EB]
    transition
  "
>
  <span className="text-xl">
    🏠
  </span>

  <span className="ml-3">
    Back to Dashboard
  </span>

  <span className="ml-2">
    →
  </span>
</Link>
      </div>
    </div>
  );
}

export default Sidebar;