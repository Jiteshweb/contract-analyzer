import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../css/auth.css"
import api from "../js/api"

export default function Login() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleLogin = async () => {
        setError("")
        try {
            const res = await api.post("/api/token/", {
                username,
                password,
            })

            localStorage.setItem("access", res.data.access)
            localStorage.setItem("refresh", res.data.refresh)

            navigate("/upload")
        } catch (err) {
            if (err.response?.data?.detail) {
                setError(err.response.data.detail)
            } else {
                setError("Login failed. Please try again.")
            }
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-title">Contract AI Analyzer</div>
                <div className="auth-subtitle">
                    Intelligent contract insights powered by AI
                </div>

                {error && <div className="auth-error">{error}</div>}

                <input
                    className="auth-input"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    className="auth-input"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className="auth-button"
                    onClick={handleLogin}
                >
                    Sign In
                </button>

                <div className="auth-link">
                    New here? <span onClick={() => navigate("/signup")}>Create account</span>
                </div>
            </div>
        </div>
    )
}