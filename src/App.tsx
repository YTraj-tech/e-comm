import { Routes, Route } from "react-router-dom"
import { NavBar } from "@/components/NavBar"
import Footer from "./components/Footer"
import Login from "@/pages/login"
import EmailVerify from "@/pages/verify"
import Home from "@/pages/Home"

const App = () => {
  return (
    <div>
        <NavBar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/verify" element={<EmailVerify />} />
          <Route path="/" element={<Home/>} />

        </Routes>
        <Footer />
    </div>
  )
}

export default App
