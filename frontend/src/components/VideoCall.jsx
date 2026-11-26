import { useEffect, useRef, useState } from "react"

function VideoCall({
  socket,
  currentUser,
  selectedChat,
  incomingCall,
  onClose,
  callerName,
  callerPhoto,
}) {
  const localVideoRef = useRef(null)
  const remoteVideoRef = useRef(null)

  const peerConnectionRef = useRef(null)
  const localStreamRef = useRef(null)
  const pendingIceCandidatesRef = useRef([])
  const hasStartedCallRef = useRef(false)

  const [callPhase, setCallPhase] = useState(
    incomingCall ? "incoming" : "calling"
  )

  const [callStatus, setCallStatus] = useState(
    incomingCall ? "Incoming call..." : "Calling..."
  )

  const [isMuted, setIsMuted] = useState(false)
  const [isCameraOff, setIsCameraOff] = useState(false)
  const [remoteVideoReady, setRemoteVideoReady] = useState(false)

  const targetUser = incomingCall?.from || selectedChat?.email
const isIncomingCall = Boolean(incomingCall)

const displayName = isIncomingCall
  ? incomingCall?.callerName ||
    selectedChat?.name ||
    incomingCall?.from ||
    "Video Call"
  : selectedChat?.name ||
    selectedChat?.email ||
    "Video Call"

const displayPhoto = isIncomingCall
  ? incomingCall?.callerPhoto ||
    selectedChat?.profilePhoto ||
    ""
  : selectedChat?.profilePhoto || ""

const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("")
}
  // --------------------------------
  // Start Camera + Microphone
  // --------------------------------
  const startCamera = async () => {
  // Do not request the same camera twice
  if (localStreamRef.current?.active) {
    return localStreamRef.current
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    })

    localStreamRef.current = stream

    if (localVideoRef.current) {
      localVideoRef.current.srcObject = stream
    }

    return stream
  } catch (error) {
    console.error("Camera/Microphone error:", error)

    let message = "Could not start camera or microphone."

    if (error.name === "NotReadableError") {
      message =
        "Camera is already in use. Close Camera, Meet, Teams, Zoom, WhatsApp, or test the other account on another device."
    } else if (error.name === "NotAllowedError") {
      message = "Camera and microphone permission was denied. Please allow them in the browser."
    } else if (error.name === "NotFoundError") {
      message = "No camera or microphone was found on this device."
    }

    setCallStatus(message)
    return null
  }
}
  // --------------------------------
  // Flush queued ICE candidates
  // --------------------------------
  const flushIceCandidates = async () => {
    if (
      !peerConnectionRef.current ||
      !peerConnectionRef.current.remoteDescription
    ) {
      return
    }

    for (const candidate of pendingIceCandidatesRef.current) {
      try {
        await peerConnectionRef.current.addIceCandidate(
          new RTCIceCandidate(candidate)
        )
      } catch (error) {
        console.error("Error adding queued ICE candidate:", error)
      }
    }

    pendingIceCandidatesRef.current = []
  }

  // --------------------------------
  // Create WebRTC Peer Connection
  // --------------------------------
  const createPeerConnection = () => {
    const peer = new RTCPeerConnection({
      iceServers: [
        {
          urls: "stun:stun.l.google.com:19302",
        },
      ],
    })

    peerConnectionRef.current = peer

    // Add local camera + microphone tracks
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => {
        peer.addTrack(track, localStreamRef.current)
      })
    }

    // Receive remote audio/video
    peer.ontrack = (event) => {
      console.log("Remote track received:", event)

      if (remoteVideoRef.current && event.streams[0]) {
        remoteVideoRef.current.srcObject = event.streams[0]
        setRemoteVideoReady(true)
      }

      setCallStatus("Connected")
      setCallPhase("connected")
    }

    // Send ICE candidates
    peer.onicecandidate = (event) => {
      if (event.candidate && targetUser) {
        socket.emit("ice_candidate", {
          to: targetUser,
          from: currentUser,
          candidate: event.candidate,
        })
      }
    }

    // Connection state
    peer.onconnectionstatechange = () => {
      const state = peer.connectionState

      console.log("WebRTC connection state:", state)

      if (state === "connecting") {
        setCallStatus("Connecting...")
      }

      if (state === "connected") {
        setCallStatus("Connected")
        setCallPhase("connected")
      }

      if (state === "disconnected") {
        setCallStatus("Connection lost")
      }

      if (state === "failed") {
        setCallStatus("Connection failed")
      }

      if (state === "closed") {
        setCallStatus("Call ended")
      }
    }

    return peer
  }

  // --------------------------------
  // Start Outgoing Call
  // --------------------------------
  const startCall = async () => {
    if (!targetUser) {
      console.error("No target user found")
      setCallStatus("User not found")
      return
    }

    const stream = await startCamera()

    if (!stream) return

    const peer = createPeerConnection()

    try {
      const offer = await peer.createOffer()

      await peer.setLocalDescription(offer)

      socket.emit("call_user", {
        to: targetUser,
        from: currentUser,
        offer,
        callerName,
        callerPhoto,
      })

      setCallPhase("calling")
      setCallStatus("Calling...")
    } catch (error) {
      console.error("Error creating offer:", error)
      setCallStatus("Call failed")
    }
  }

  // --------------------------------
  // Accept Incoming Call
  // --------------------------------
  const acceptCall = async () => {
    if (!incomingCall?.offer || !incomingCall?.from) {
      console.error("Invalid incoming call data")
      return
    }

    console.log("Accepting call from:", incomingCall.from)

    setCallPhase("connecting")
    setCallStatus("Starting camera...")

    const stream = await startCamera()

    if (!stream) {
      setCallPhase("incoming")
      return
    }

    const peer = createPeerConnection()

    try {
      // Set caller's offer
      await peer.setRemoteDescription(
        new RTCSessionDescription(incomingCall.offer)
      )

      // Add queued ICE candidates
      await flushIceCandidates()

      // Create answer
      const answer = await peer.createAnswer()

      await peer.setLocalDescription(answer)

      // Send answer to caller
      socket.emit("call_accepted", {
        to: incomingCall.from,
        from: currentUser,
        answer,
      })

      console.log("Call accepted and answer sent")

      // IMPORTANT:
      // Do NOT call onAccept()
      // because that would unmount this component.

      setCallPhase("connecting")
      setCallStatus("Connecting...")
    } catch (error) {
      console.error("Error accepting call:", error)

      setCallPhase("incoming")
      setCallStatus("Call failed")
    }
  }

  // --------------------------------
  // Cleanup
  // --------------------------------
  const cleanupCall = () => {
    console.log("Cleaning up video call")

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => {
        track.stop()
      })

      localStreamRef.current = null
    }

    if (peerConnectionRef.current) {
      peerConnectionRef.current.close()
      peerConnectionRef.current = null
    }

    pendingIceCandidatesRef.current = []

    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null
    }

    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = null
    }

    setRemoteVideoReady(false)
  }

  // --------------------------------
  // End Call
  // --------------------------------
  const endCall = () => {
    console.log("Ending call")

    if (targetUser) {
      socket.emit("call_ended", {
        to: targetUser,
        from: currentUser,
      })
    }

    cleanupCall()
    onClose()
  }

  // --------------------------------
  // Reject Call
  // --------------------------------
  const rejectCall = () => {
    console.log("Rejecting call")

    if (incomingCall?.from) {
      socket.emit("call_rejected", {
        to: incomingCall.from,
        from: currentUser,
      })
    }

    cleanupCall()
    onClose()
  }

  // --------------------------------
  // Mute / Unmute
  // --------------------------------
  const toggleMute = () => {
    if (!localStreamRef.current) return

    const audioTracks = localStreamRef.current.getAudioTracks()

    audioTracks.forEach((track) => {
      track.enabled = !track.enabled
    })

    setIsMuted((prev) => !prev)
  }

  // --------------------------------
  // Camera ON / OFF
  // --------------------------------
  const toggleCamera = () => {
    if (!localStreamRef.current) return

    const videoTracks = localStreamRef.current.getVideoTracks()

    videoTracks.forEach((track) => {
      track.enabled = !track.enabled
    })

    setIsCameraOff((prev) => !prev)
  }

  // --------------------------------
  // Socket Listeners
  // --------------------------------
  useEffect(() => {
    if (!socket || !currentUser) return

    // Caller receives answer
    const handleCallAccepted = async ({ answer }) => {
      console.log("Call accepted by receiver")

      if (!peerConnectionRef.current) {
        console.error("Peer connection not found")
        return
      }

      try {
        await peerConnectionRef.current.setRemoteDescription(
          new RTCSessionDescription(answer)
        )

        await flushIceCandidates()

        setCallPhase("connecting")
        setCallStatus("Connecting...")
      } catch (error) {
        console.error("Error setting remote answer:", error)
        setCallStatus("Call failed")
      }
    }

    // Receive ICE candidate
    const handleIceCandidate = async ({ candidate }) => {
      if (!candidate) return

      if (
        !peerConnectionRef.current ||
        !peerConnectionRef.current.remoteDescription
      ) {
        pendingIceCandidatesRef.current.push(candidate)
        return
      }

      try {
        await peerConnectionRef.current.addIceCandidate(
          new RTCIceCandidate(candidate)
        )
      } catch (error) {
        console.error("Error adding ICE candidate:", error)
      }
    }

    // Receiver rejected
    const handleCallRejected = () => {
      setCallPhase("ended")
      setCallStatus("Call rejected")

      setTimeout(() => {
        cleanupCall()
        onClose()
      }, 1200)
    }

    // Other person ended call
    const handleCallEnded = () => {
      setCallPhase("ended")
      setCallStatus("Call ended")

      setTimeout(() => {
        cleanupCall()
        onClose()
      }, 500)
    }

    socket.on("call_accepted", handleCallAccepted)
    socket.on("ice_candidate", handleIceCandidate)
    socket.on("call_rejected", handleCallRejected)
    socket.on("call_ended", handleCallEnded)

    return () => {
      socket.off("call_accepted", handleCallAccepted)
      socket.off("ice_candidate", handleIceCandidate)
      socket.off("call_rejected", handleCallRejected)
      socket.off("call_ended", handleCallEnded)
    }
  }, [socket, currentUser, targetUser])

  // --------------------------------
  // Automatically start outgoing call
  // --------------------------------
  useEffect(() => {
  if (incomingCall) {
    return
  }

  // React StrictMode can run effects twice in development.
  // This guard prevents a second camera request / second offer.
  if (!hasStartedCallRef.current) {
    hasStartedCallRef.current = true
    startCall()
  }

  return () => {
    cleanupCall()
  }
}, [])

  // --------------------------------
  // UI
  // --------------------------------
  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col">

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 px-6 py-5 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">

        <div>
          <h2 className="text-white text-lg font-semibold">
  {displayName}
</h2>

          <p className="text-white/70 text-sm">
            {callStatus}
          </p>
        </div>

        {callPhase !== "incoming" && (
          <button
            onClick={endCall}
            className="text-white text-2xl hover:scale-110 transition"
          >
            ✕
          </button>
        )}
      </div>

      {/* Remote Video Area */}
      <div className="flex-1 relative flex items-center justify-center bg-gray-950">

        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Waiting / Connecting Screen */}
        {!remoteVideoReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-950">

            <div className="text-center text-white">

              {displayPhoto ? (
  <img
    src={displayPhoto}
    alt={displayName}
    className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-white/20"
  />
) : (
  <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-3xl font-bold mx-auto mb-4 border-4 border-white/20">
    {getInitials(displayName)}
  </div>
)}

              <p className="text-lg">
                {callStatus}
              </p>

            </div>

          </div>
        )}

        {/* Local Video */}
        <div className="absolute right-5 top-20 w-36 h-48 md:w-48 md:h-64 rounded-2xl overflow-hidden border-2 border-white/30 bg-black shadow-xl">

          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover"
          />

          {isCameraOff && (
            <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
              <span className="text-white text-3xl">
                📷
              </span>
            </div>
          )}

        </div>

      </div>

      {/* Incoming Call Buttons */}
      {callPhase === "incoming" && (
        <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-6">

          <button
            onClick={rejectCall}
            className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white text-2xl transition shadow-lg"
            title="Reject call"
          >
            📞
          </button>

          <button
            onClick={acceptCall}
            className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white text-2xl transition shadow-lg"
            title="Accept call"
          >
            📹
          </button>

        </div>
      )}

      {/* Connecting / Connected Controls */}
      {callPhase !== "incoming" &&
        callPhase !== "ended" && (
          <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-5">

            {/* Mic */}
            <button
              onClick={toggleMute}
              className="w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 text-white text-xl backdrop-blur transition"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? "🔇" : "🎙️"}
            </button>

            {/* Camera */}
            <button
              onClick={toggleCamera}
              className="w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 text-white text-xl backdrop-blur transition"
              title={
                isCameraOff
                  ? "Turn camera on"
                  : "Turn camera off"
              }
            >
              {isCameraOff ? "📷" : "🎥"}
            </button>

            {/* End */}
            <button
              onClick={endCall}
              className="w-14 h-14 rounded-full bg-red-100 hover:bg-red-600 text-white text-xl transition"
              title="End call"
            >
              📞
            </button>

          </div>
        )}

    </div>
  )
}

export default VideoCall