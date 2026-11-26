import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Sidebar from "../components/Sidebar"
import { io } from "socket.io-client"
import VideoCall from "../components/VideoCall"
function Inbox() {
  const student = JSON.parse(
    localStorage.getItem("globalynUser")
  )
  const mentor = JSON.parse(
    localStorage.getItem("mentorUser")
  )
  const [connectedMentors, setConnectedMentors] =
    useState([])
  const [connectedStudents, setConnectedStudents] =
    useState([])
  const [selectedChat, setSelectedChat] =
    useState(null)
  const [messages, setMessages] =
    useState([])
  const [message, setMessage] =
    useState("")
  const [incomingCall, setIncomingCall] = useState(null)
  const [activeCall, setActiveCall] = useState(null)
  const [socket] = useState(() =>
    io("http://localhost:5000")
  )
  // =========================================
  // CURRENT USER
  // =========================================
  const currentUser = student
    ? student.email
    : mentor?.email
useEffect(() => {
  if (!socket || !currentUser) return
  const registerUser = () => {
    console.log("Registering socket for:", currentUser)
    socket.emit("register_user", currentUser)
  }
  if (socket.connected) {
    registerUser()
  }
  socket.on("connect", registerUser)
  return () => {
    socket.off("connect", registerUser)
  }
}, [socket, currentUser])
  // =========================================
  // SEND MESSAGE
  // =========================================
  const sendMessage = async () => {
    if (!message.trim() || !selectedChat) return
    try {
      const text = message.trim()
      await fetch(
        "http://localhost:5000/send-message",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            senderEmail: currentUser,
            receiverEmail: selectedChat.email,
            message: text,
          }),
        }
      )
      socket.emit("send_message", {
        senderEmail: currentUser,
        receiverEmail: selectedChat.email,
        message: text,
      })
      setMessage("")
      loadMessages(selectedChat)
    } catch (error) {
      console.error(
        "Send message error:",
        error
      )
    }
  }
  const startVideoCall = () => {
  if (!selectedChat) return
  setActiveCall({
    mode: "outgoing",
    target: selectedChat,
  })
}
  // =========================================
  // LOAD MESSAGES
  // =========================================
  const loadMessages = async (person) => {
    setSelectedChat(person)
    try {
      const response = await fetch(
        `http://localhost:5000/messages/${currentUser}/${person.email}`
      )
      const data = await response.json()
      setMessages(data)
    } catch (error) {
      console.error(
        "Load messages error:",
        error
      )
      setMessages([])
    }
  }
  // =========================================
  // GET CONNECTED USERS
  // =========================================
  useEffect(() => {
  if (student) {
    // Load connected mentors
    fetch(
      `http://localhost:5000/connected-mentors/${encodeURIComponent(
        student.email
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        setConnectedMentors(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Connected mentors error:", error);
        setConnectedMentors([]);
      });
    // Load connected students
    fetch(
      `http://localhost:5000/connected-students/${encodeURIComponent(
        student.email
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        setConnectedStudents(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Connected students error:", error);
        setConnectedStudents([]);
      });
  } else if (mentor) {
    // Only mentors use this
    fetch(
      `http://localhost:5000/connected-mentor-students/${encodeURIComponent(
        mentor.email
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        setConnectedStudents(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Mentor students error:", error);
        setConnectedStudents([]);
      });
  }
}, []);
  // =========================================
  // SOCKET.IO
  // =========================================
  useEffect(() => {
  const handleReceiveMessage = () => {
    if (selectedChat) {
      loadMessages(selectedChat)
    }
  }
  const handleIncomingCall = ({ from, offer, callerName,
  callerPhoto, }) => {
  console.log("📞 Incoming video call from:", from)
  setIncomingCall({
    from,
    offer,
    callerName,
  callerPhoto,

  })
}
  socket.on("receive_message", handleReceiveMessage)
  socket.on("incoming_call", handleIncomingCall)
  return () => {
    socket.off("receive_message", handleReceiveMessage)
    socket.off("incoming_call", handleIncomingCall)
  }
}, [selectedChat])
  // =========================================
  // ANIMATION VARIANTS
  // =========================================
  const contactVariants = {
    hidden: {
      opacity: 0,
      x: -20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.35,
      },
    },
  }
  const messageVariants = {
    hidden: {
      opacity: 0,
      y: 12,
      scale: 0.96,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.25,
      },
    },
  }
  return (
    <div className="flex min-h-screen bg-[#EFF6FF]">
{(activeCall || incomingCall) && (
  <VideoCall
  socket={socket}
  currentUser={currentUser}
  callerName={student?.name || mentor?.name || currentUser}
  callerPhoto={student?.profilePhoto || mentor?.profilePhoto || ""}
  selectedChat={
    activeCall?.target ||
    selectedChat ||
    (incomingCall
      ? {
          email: incomingCall.from,
          name: incomingCall.callerName || incomingCall.from,
          profilePhoto: incomingCall.callerPhoto || "",
        }
      : null)
  }
  incomingCall={incomingCall}
  onClose={() => {
    setActiveCall(null)
    setIncomingCall(null)
  }}
/>
)}
      {/* =========================================
          MAIN SIDEBAR
      ========================================= */}
      <Sidebar />
      {/* =========================================
          CONTACTS PANEL
      ========================================= */}
      <div
        className="
          w-[350px]
          bg-white
          border-r
          border-[#BFDBFE]
          flex
          flex-col
          h-screen
        "
      >
        {/* HEADER */}
        <div className="p-7 border-b border-[#DBEAFE]">
          <p
            className="
              text-[#3B82F6]
              text-sm
              font-semibold
              tracking-widest
            "
          >
            ABROADBUDDY
          </p>
          <div className="flex items-center gap-3 mt-2">
            <h1
              className="
                text-4xl
                font-bold
                text-[#1E3A8A]
              "
            >
              Inbox
            </h1>
            <div
              className="
                w-3
                h-3
                rounded-full
                bg-[#3B82F6]
                animate-pulse
              "
            />
          </div>
          <p
            className="
              text-gray-500
              mt-2
              text-sm
            "
          >
            Your connections
          </p>
        </div>
        {/* =========================================
            CONTACT LIST
        ========================================= */}
        <div
          className="
            flex-1
            overflow-y-auto
            p-5
          "
        >
          {/* =====================================
              MENTORS
          ===================================== */}
          {student && (
            <div>
              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-4
                "
              >
                <h2
                  className="
                    text-lg
                    font-bold
                    text-[#1E3A8A]
                  "
                >
                  Mentors
                </h2>
                <span
                  className="
                    px-3
                    py-1
                    rounded-full
                    bg-[#DBEAFE]
                    text-[#2563EB]
                    text-xs
                    font-bold
                  "
                >
                  {connectedMentors.length}
                </span>
              </div>
              <motion.div
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                {connectedMentors.map(
                  (mentorItem) => (
                    <motion.div
                      key={mentorItem.email}
                      variants={contactVariants}
                      whileHover={{
                        x: 4,
                        scale: 1.01,
                      }}
                      whileTap={{
                        scale: 0.98,
                      }}
                      onClick={() =>
                        loadMessages(
                          mentorItem
                        )
                      }
                      className={`
                        cursor-pointer
                        p-4
                        rounded-2xl
                        border
                        transition-all
                        ${
                          selectedChat?.email ===
                          mentorItem.email
                            ? "bg-[#DBEAFE] border-[#60A5FA] shadow-sm"
                            : "bg-white border-transparent hover:bg-[#F8FBFF] hover:border-[#DBEAFE]"
                        }
                      `}
                    >
                      <div
                        className="
                          flex
                          items-center
                          gap-4
                        "
                      >
                        {/* PROFILE PHOTO */}
                        <div className="relative">
                          <img
                            src={
                              mentorItem.profilePhoto ||
                              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                mentorItem.name || "Mentor"
                              )}&background=DBEAFE&color=1E3A8A`
                            }
                            alt={mentorItem.name}
                            className="
                              w-14
                              h-14
                              rounded-full
                              object-cover
                              border-2
                              border-[#BFDBFE]
                            "
                          />
                          <span
                            className="
                              absolute
                              bottom-0
                              right-0
                              w-3.5
                              h-3.5
                              bg-[#3B82F6]
                              border-2
                              border-white
                              rounded-full
                            "
                          />
                        </div>
                        {/* NAME */}
                        <div className="min-w-0">
                          <p
                            className="
                              font-bold
                              text-[#1E3A8A]
                              text-lg
                              truncate
                            "
                          >
                            {mentorItem.name}
                          </p>
                          <p
                            className="
                              text-gray-500
                              text-sm
                              mt-1
                            "
                          >
                            Mentor
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )
                )}
              </motion.div>
            </div>
          )}
          {/* =====================================
              STUDENTS
          ===================================== */}
          <div className="mt-8">
            <div
              className="
                flex
                items-center
                justify-between
                mb-4
              "
            >
              <h2
                className="
                  text-lg
                  font-bold
                  text-[#1E3A8A]
                "
              >
                Students
              </h2>
              <span
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-[#DBEAFE]
                  text-[#2563EB]
                  text-xs
                  font-bold
                "
              >
                {connectedStudents.length}
              </span>
            </div>
            <motion.div
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {connectedStudents.map(
                (studentItem) => (
                  <motion.div
                    key={studentItem.email}
                    variants={contactVariants}
                    whileHover={{
                      x: 4,
                      scale: 1.01,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    onClick={() =>
                      loadMessages(
                        studentItem
                      )
                    }
                    className={`
                      cursor-pointer
                      p-4
                      rounded-2xl
                      border
                      transition-all
                      ${
                        selectedChat?.email ===
                        studentItem.email
                          ? "bg-[#DBEAFE] border-[#60A5FA] shadow-sm"
                          : "bg-white border-transparent hover:bg-[#F8FBFF] hover:border-[#DBEAFE]"
                      }
                    `}
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-4
                      "
                    >
                      {/* PROFILE PHOTO */}
                      <div className="relative">
                        <img
                          src={
                            studentItem.profilePhoto ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              studentItem.name || "Student"
                            )}&background=DBEAFE&color=1E3A8A`
                          }
                          alt={studentItem.name}
                          className="
                            w-14
                            h-14
                            rounded-full
                            object-cover
                            border-2
                            border-[#BFDBFE]
                          "
                        />
                        <span
                          className="
                            absolute
                            bottom-0
                            right-0
                            w-3.5
                            h-3.5
                            bg-[#3B82F6]
                            border-2
                            border-white
                            rounded-full
                          "
                        />
                      </div>
                      {/* NAME */}
                      <div className="min-w-0">
                        <p
                          className="
                            font-bold
                            text-[#1E3A8A]
                            text-lg
                            truncate
                          "
                        >
                          {studentItem.name}
                        </p>
                        <p
                          className="
                            text-gray-500
                            text-sm
                            mt-1
                          "
                        >
                          Student
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </motion.div>
          </div>
        </div>
      </div>
      {/* =========================================
          CHAT AREA
      ========================================= */}
      <div
        className="
          flex-1
          flex
          flex-col
          h-screen
        "
      >
        {selectedChat ? (
          <>
            {/* =====================================
                CHAT HEADER
            ===================================== */}
            <motion.div
              initial={{
                opacity: 0,
                y: -15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
                bg-white
                border-b
                border-[#BFDBFE]
                px-8
                py-5
                flex
                items-center
                gap-4
                justify-between
              "
            >
<div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={
                    selectedChat.profilePhoto ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      selectedChat.name || "User"
                    )}&background=DBEAFE&color=1E3A8A`
                  }
                  alt={selectedChat.name}
                  className="
                    w-14
                    h-14
                    rounded-full
                    object-cover
                    border-2
                    border-[#BFDBFE]
                  "
                />
                <span
                  className="
                    absolute
                    bottom-0
                    right-0
                    w-3.5
                    h-3.5
                    bg-[#3B82F6]
                    border-2
                    border-white
                    rounded-full
                  "
                />
              </div>
              <div>
                <h2
                  className="
                    text-2xl
                    font-bold
                    text-[#1E3A8A]
                  "
                >
                  {selectedChat.name}
                </h2>
                <p
                  className="
                    text-[#3B82F6]
                    text-sm
                    font-medium
                  "
                >
                  Connected
                </p>
              </div>
              </div>
              <button
  onClick={startVideoCall}
  className="
    w-12
    h-12
    rounded-full
    bg-[#DBEAFE]
    hover:bg-[#BFDBFE]
    text-[#1E3A8A]
    text-xl
    flex
    items-center
    justify-center
    transition
    shadow-sm
  "
  title="Start video call"
>
  🎥
</button>
            </motion.div>
            {/* =====================================
                MESSAGES
            ===================================== */}
            <div
              className="
                flex-1
                overflow-y-auto
                p-8
                bg-[#F8FBFF]
              "
            >
              {messages.length === 0 ? (
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  className="
                    h-full
                    flex
                    items-center
                    justify-center
                  "
                >
                  <div className="text-center">
                    <motion.div
                      animate={{
                        y: [0, -7, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="
                        w-20
                        h-20
                        rounded-full
                        bg-[#DBEAFE]
                        flex
                        items-center
                        justify-center
                        mx-auto
                        text-4xl
                      "
                    >
                      💬
                    </motion.div>
                    <h3
                      className="
                        text-xl
                        font-bold
                        text-[#1E3A8A]
                        mt-5
                      "
                    >
                      Start a conversation
                    </h3>
                    <p
                      className="
                        text-gray-500
                        mt-2
                      "
                    >
                      Send your first message to{" "}
                      {selectedChat.name}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div
                  className="
                    space-y-3
                    max-w-5xl
                    mx-auto
                  "
                >
                  <AnimatePresence initial={false}>
                    {messages.map((msg) => {
                      const isMine =
                        msg.senderEmail ===
                        currentUser
                      return (
                        <motion.div
                          key={msg.id}
                          variants={
                            messageVariants
                          }
                          initial="hidden"
                          animate="visible"
                          className={`
                            flex
                            ${
                              isMine
                                ? "justify-end"
                                : "justify-start"
                            }
                          `}
                        >
                          <div
                            className={`
                              max-w-[70%]
                              px-5
                              py-3
                              rounded-3xl
                              shadow-sm
                              ${
                                isMine
                                  ? "bg-[#2563EB] text-white rounded-br-md"
                                  : "bg-white text-[#1E3A8A] border border-[#DBEAFE] rounded-bl-md"
                              }
                            `}
                          >
                            <p
                              className="
                                leading-relaxed
                              "
                            >
                              {msg.message}
                            </p>
                          </div>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>
            {/* =====================================
                MESSAGE INPUT
            ===================================== */}
            <div
              className="
                bg-white
                border-t
                border-[#BFDBFE]
                p-5
              "
            >
              <div
                className="
                  max-w-5xl
                  mx-auto
                  flex
                  gap-3
                "
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) =>
                    setMessage(
                      e.target.value
                    )
                  }
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter"
                    ) {
                      sendMessage()
                    }
                  }}
                  placeholder="Type a message..."
                  className="
                    flex-1
                    border
                    border-[#BFDBFE]
                    bg-[#F8FBFF]
                    px-5
                    py-4
                    rounded-2xl
                    outline-none
                    text-[#1E3A8A]
                    placeholder:text-gray-400
                    focus:border-[#3B82F6]
                    focus:ring-4
                    focus:ring-[#DBEAFE]
                    transition
                  "
                />
                <motion.button
                  onClick={sendMessage}
                  whileHover={{
                    scale: 1.04,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="
                    bg-[#2563EB]
                    hover:bg-[#1E3A8A]
                    text-white
                    px-7
                    rounded-2xl
                    font-semibold
                    shadow-sm
                    transition-colors
                  "
                >
                  Send
                </motion.button>
              </div>
            </div>
          </>
        ) : (
          /* =====================================
             NO CHAT SELECTED
          ===================================== */
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="
              flex-1
              flex
              items-center
              justify-center
              bg-[#F8FBFF]
            "
          >
            <div className="text-center">
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  w-24
                  h-24
                  rounded-full
                  bg-[#DBEAFE]
                  flex
                  items-center
                  justify-center
                  mx-auto
                  text-5xl
                "
              >
                📥
              </motion.div>
              <h2
                className="
                  text-3xl
                  font-bold
                  text-[#1E3A8A]
                  mt-6
                "
              >
                Your Inbox
              </h2>
              <p
                className="
                  text-gray-500
                  mt-2
                  text-lg
                "
              >
                Select a connection to start chatting
              </p>
              <div
                className="
                  mt-5
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-full
                  bg-[#DBEAFE]
                  text-[#2563EB]
                  text-sm
                  font-medium
                "
              >
                <span
                  className="
                    w-2
                    h-2
                    rounded-full
                    bg-[#3B82F6]
                    animate-pulse
                  "
                />
                Your connections are waiting
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
export default Inbox




