import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Upload from "./pages/Upload"

function App() {
  const token = localStorage.getItem("access")
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/upload" element={token ? <Upload /> : <Navigate to="/" />} />
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
