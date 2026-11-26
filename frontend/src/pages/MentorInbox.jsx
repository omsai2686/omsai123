import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { io } from "socket.io-client"
import VideoCall from "../components/VideoCall"

function Inbox() {
  const mentor = JSON.parse(
    localStorage.getItem("mentorUser")
  )

  const [connectedStudents, setConnectedStudents] =
    useState([])

  const [selectedChat, setSelectedChat] =
    useState(null)

  const [messages, setMessages] =
    useState([])

  const [message, setMessage] =
    useState("")

  // =========================================
  // VIDEO CALL STATES
  // =========================================

  const [activeCall, setActiveCall] = useState(null)
  const [incomingCall, setIncomingCall] = useState(null)

  // =========================================
  // SOCKET CONNECTION
  // =========================================

  const [socket] = useState(() =>
    io("http://localhost:5000")
  )

  const currentUser = mentor?.email
  console.log("MENTOR EMAIL:", currentUser)

  // =========================================
  // REGISTER USER WITH SOCKET
  // =========================================

  useEffect(() => {
    if (!socket || !currentUser) return

    const registerUser = () => {
      console.log(
        "Registering mentor socket for:",
        currentUser
      )

      socket.emit(
        "register_user",
        currentUser
      )
    }

    if (socket.connected) {
      registerUser()
    }

    socket.on(
      "connect",
      registerUser
    )

    return () => {
      socket.off(
        "connect",
        registerUser
      )
    }
  }, [socket, currentUser])

  // =========================================
  // SEND MESSAGE
  // =========================================

  const sendMessage = async () => {
    if (
      !message.trim() ||
      !selectedChat
    ) {
      return
    }

    const senderEmail = mentor.email
    const text = message.trim()

    try {
      await fetch(
        "http://localhost:5000/send-message",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            senderEmail: senderEmail,
            receiverEmail: selectedChat.email,
            message: text
          })
        }
      )

      socket.emit(
        "send_message",
        {
          senderEmail: senderEmail,
          receiverEmail: selectedChat.email,
          message: text
        }
      )

      setMessage("")

      loadMessages(selectedChat)

    } catch (error) {
      console.error(
        "Send message error:",
        error
      )
    }
  }

  // =========================================
  // LOAD MESSAGES
  // =========================================

  const loadMessages = async (person) => {
    setSelectedChat(person)

    const senderEmail = mentor.email

    try {
      const response = await fetch(
        `http://localhost:5000/messages/${senderEmail}/${person.email}`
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
  // GET CONNECTED STUDENTS
  // =========================================

  useEffect(() => {
    if (!mentor) return

    fetch(
      `http://localhost:5000/connected-mentor-students/${mentor.email}`
    )
      .then((res) => res.json())
      .then((data) => {
        setConnectedStudents(data)
      })
      .catch((error) => {
        console.error(
          "Connected students error:",
          error
        )
      })
  }, [mentor])

  // =========================================
  // RECEIVE CHAT MESSAGE
  // =========================================

  useEffect(() => {
    const handleReceiveMessage = () => {
      if (selectedChat) {
        loadMessages(selectedChat)
      }
    }

    socket.on(
      "receive_message",
      handleReceiveMessage
    )

    return () => {
      socket.off(
        "receive_message",
        handleReceiveMessage
      )
    }
  }, [socket, selectedChat])

  // =========================================
  // INCOMING VIDEO CALL
  // =========================================

  useEffect(() => {
    const handleIncomingCall = (data) => {
      console.log(
        "Incoming video call:",
        data
      )

      setIncomingCall(data)
    }

    socket.on(
      "incoming_call",
      handleIncomingCall
    )

    return () => {
      socket.off(
        "incoming_call",
        handleIncomingCall
      )
    }
  }, [socket])

  // =========================================
  // ANIMATIONS
  // =========================================

  const contactVariants = {
    hidden: {
      opacity: 0,
      x: -20
    },

    visible: {
      opacity: 1,
      x: 0,

      transition: {
        duration: 0.35
      }
    }
  }

  const messageVariants = {
    hidden: {
      opacity: 0,
      y: 12,
      scale: 0.96
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: 0.25
      }
    }
  }

  return (
    <div className="flex min-h-screen bg-[#EFF6FF]">

      {/* =========================================
          LEFT CONTACT PANEL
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
            Your connected students
          </p>

        </div>

        {/* =========================================
            STUDENT LIST
        ========================================= */}

        <div
          className="
            flex-1
            overflow-y-auto
            p-5
          "
        >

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

            {connectedStudents.length === 0 ? (

              <div
                className="
                  text-center
                  py-10
                  text-gray-400
                  text-sm
                "
              >
                No connected students yet.
              </div>

            ) : (

              connectedStudents.map(
                (student) => (

                  <motion.div
                    key={student.email}

                    variants={contactVariants}

                    whileHover={{
                      x: 4,
                      scale: 1.01
                    }}

                    whileTap={{
                      scale: 0.98
                    }}

                    onClick={() =>
                      loadMessages(student)
                    }

                    className={`
                      cursor-pointer
                      p-4
                      rounded-2xl
                      border
                      transition-all

                      ${
                        selectedChat?.email ===
                        student.email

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

                      {/* STUDENT PHOTO */}

                      <div className="relative">

                        <img
                          src={
                            student.profilePhoto ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              student.name || "Student"
                            )}&background=DBEAFE&color=1E3A8A`
                          }

                          alt={student.name}

                          className="
                            w-14
                            h-14
                            rounded-full
                            object-cover
                            border-2
                            border-[#BFDBFE]
                          "
                        />

                        {/* ONLINE DOT */}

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

                      {/* STUDENT NAME */}

                      <div className="min-w-0">

                        <p
                          className="
                            font-bold
                            text-[#1E3A8A]
                            text-lg
                            truncate
                          "
                        >
                          {student.name}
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
              )

            )}

          </motion.div>

        </div>

      </div>

      {/* =========================================
          RIGHT CHAT AREA
      ========================================= */}

      <div
        className="
          flex-1
          flex
          flex-col
          h-screen
        "
      >

        {/* =========================================
            CHAT / NO CHAT
        ========================================= */}

        {selectedChat ? (

          <>

            {/* =====================================
                CHAT HEADER
            ===================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: -15
              }}

              animate={{
                opacity: 1,
                y: 0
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
              "
            >

              <div className="relative">

                <img
                  src={
                    selectedChat.profilePhoto ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      selectedChat.name || "Student"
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

              <div className="flex-1">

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
                  Connected Student
                </p>

              </div>

              {/* =================================
                  VIDEO CALL BUTTON
              ================================= */}

              <motion.button

                onClick={() => {

                  console.log(
                    "Starting video call to:",
                    selectedChat.email
                  )

                  setActiveCall({
                    mode: "outgoing",
                    target: selectedChat
                  })

                }}

                whileHover={{
                  scale: 1.08
                }}

                whileTap={{
                  scale: 0.92
                }}

                title="Start video call"

                className="
                  w-12
                  h-12
                  rounded-full
                  bg-[#EFF6FF]
                  hover:bg-[#DBEAFE]
                  border
                  border-[#BFDBFE]
                  flex
                  items-center
                  justify-center
                  text-2xl
                  shadow-sm
                  transition
                "
              >
                📹
              </motion.button>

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
                    scale: 0.95
                  }}

                  animate={{
                    opacity: 1,
                    scale: 1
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
                        y: [0, -7, 0]
                      }}

                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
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
                        mentor.email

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

                            <p className="leading-relaxed">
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
                    scale: 1.04
                  }}

                  whileTap={{
                    scale: 0.95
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
              opacity: 0
            }}

            animate={{
              opacity: 1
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
                  y: [0, -8, 0]
                }}

                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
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
                Select a student to start chatting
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

                Your students are waiting

              </div>

            </div>

          </motion.div>

        )}

        {/* =========================================
            VIDEO CALL COMPONENT
            IMPORTANT:
            OUTSIDE selectedChat TERNARY
        ========================================= */}

        {(activeCall || incomingCall) && (

          <VideoCall
            socket={socket}

            currentUser={currentUser}

            selectedChat={
              activeCall?.target ||
              selectedChat ||
              (
                incomingCall
                  ? {
                      email: incomingCall.from,
                      name: incomingCall.from
                    }
                  : null
              )
            }

            incomingCall={incomingCall}

            onClose={() => {
              setActiveCall(null)
              setIncomingCall(null)
            }}
          />

        )}

      </div>

    </div>
  )
}

export default Inbox