import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Destinations from "./pages/Destinations"
import Canada from "./pages/Canada"
import USA from "./pages/USA"
import UK from "./pages/UK"
import Australia from "./pages/Australia"
import MentorLogin from "./pages/MentorLogin"
import MentorSignup from "./pages/MentorSignup"
import MentorDashboard from "./pages/MentorDashboard"
import MentorProfile from "./pages/MentorProfile"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Dashboard from "./pages/dashboard"
import AdmitIQ from "./pages/AdmitIQ"
import ScholarHunt from "./pages/ScholarHunt"
import VisaReady from "./pages/VisaReady"
import AbroadBuddy from "./pages/Mentors"
import StudentRequests from "./pages/StudentRequests"
import Profile from "./pages/Profile"
import ResourceGuide from "./pages/ResourceGuide"
import Applications from "./pages/applications"
import Mentors from "./pages/Mentors"
import Students from "./pages/Students"
import Inbox from "./pages/Inbox"
import MentorInbox from "./pages/MentorInbox"
import StudentConnections from "./pages/StudentConnections"
import IELTS from "./pages/IELTS"
import SOP from "./pages/SOP"
import HomePreview from "./pages/HomePreview";
import CareerMatch from "./pages/CareerMatch"
import Accommodations from "./pages/Accommodations"
import PartTimeWork from "./pages/PartTimeWork"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/canada" element={<Canada />} />
        <Route path="/usa" element={<USA />} />
        <Route path="/uk" element={<UK />} />
        <Route path="/australia" element={<Australia />} />
        <Route path="/MentorLogin" element={<MentorLogin />} />
        <Route path="/MentorSignup" element={<MentorSignup />} />
        <Route path="/MentorDashboard" element={<MentorDashboard />} />
        <Route path="/MentorProfile" element={<MentorProfile />}/>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admitiq" element={<AdmitIQ />} />
        <Route path="/scholarhunt" element={<ScholarHunt />} />
        <Route path="/visaready" element={<VisaReady />} />
        <Route path="/abroadbuddy" element={<Mentors/>} />
        <Route path="/student-requests" element={<StudentRequests />}/>
        <Route path="/profile" element={<Profile />} />
        <Route path="/resource-guide/:slug" element={<ResourceGuide />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/mentors" element={<Mentors />} />
        <Route path="/students" element={<Students />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/mentor-inbox"element={<MentorInbox />}/>
        <Route path="/student-connections" element={<StudentConnections />}/>
        <Route path="/resources/ielts" element={<IELTS />} />
        <Route path="/resources/sop" element={<SOP />} />
        <Route path="/home-preview" element={<HomePreview />} />
        <Route path="/career-match" element={<CareerMatch />} />
        <Route path="/resources/accommodations" element={<Accommodations />} />
        <Route path="/resources/part-time-work" element={<PartTimeWork />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App