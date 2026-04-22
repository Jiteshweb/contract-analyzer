import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import "../css/auth.css"
import api from "../js/api"

export default function Signup() {
    const [username, setUsername] = useState("")
    const [first_name, setFirstName] = useState("")
    const [last_name, setLastName] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleSignup = async () => {
        const res = await api.post("/api/contracts/register/", {
            username,
            first_name,
            last_name,
            password,
        })
        alert("Signup successful")
        navigate("/login")
    }

    return (
        <div className="auth-container">
            <div className="auth-card">

                <div className="auth-title">Create Account</div>
                <div className="auth-subtitle">
                    Start analyzing contracts with AI
                </div>

                <input
                    className="auth-input"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    className="auth-input"
                    placeholder="First name"
                    value={first_name}
                    onChange={(e) => setFirstName(e.target.value)}
                />

                <input
                    className="auth-input"
                    placeholder="Last name"
                    value={last_name}
                    onChange={(e) => setLastName(e.target.value)}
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
                    onClick={handleSignup}
                >
                    Sign Up
                </button>

                <div className="auth-link">
                    Already have an account?{" "}
                    <span onClick={() => navigate("/")}>
                        Sign in
                    </span>
                </div>

            </div>
        </div>
    )
}
