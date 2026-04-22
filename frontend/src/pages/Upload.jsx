import { useState, useEffect } from "react"
import api from "../js/api"
import { useNavigate } from "react-router-dom"
import AnalysisBox from "./AnalysisBox"
import "../css/auth.css"
import DataTable from "react-data-table-component"
import { useParams } from "react-router-dom";

export default function Upload() {
    const [file, setFile] = useState(null)
    const [contracts, setContracts] = useState([])
    const [analysis, setAnalysis] = useState(null)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const fetchContracts = async () => {
        const res = await api.get("/api/contracts/list/")
        setContracts(res.data)
    }
    const handleViewAnalysis = async (id) => {
        setLoading(true)
        const res = await api.get(`/api/contracts/analysis/${id}/`)
        setAnalysis(res.data)
        setLoading(false)
    }
    useEffect(() => {
        fetchContracts()
    }, [])

    const handleUpload = async () => {
        if (!file) return alert("Select a file")

        const formData = new FormData()
        formData.append("file", file)

        setLoading(true)

        const res = await api.post("/api/contracts/upload/", formData)

        setAnalysis(res.data)
        setLoading(false)
    }

    const handleLogout = () => {
        localStorage.removeItem("token")
        navigate("/login")
    }
    const columns = [
        {
            name: "S No.",
            cell: (row, index) => index + 1,
            width: "80px"
        },
        {
            name: "File",
            selector: row => row.file.split("/").pop(),
            sortable: true
        },
        {
            name: "Status",
            selector: row => row.status,
            sortable: true
        },
        {
            name: "Action",
            cell: row => (
                <button
                    className="auth-button"
                    onClick={() => handleViewAnalysis(row.id)}
                >
                    View
                </button>
            )
        }
    ]
    const [search, setSearch] = useState("")

    const filteredContracts = contracts.filter(c =>
        c.file.toLowerCase().includes(search.toLowerCase())
    )
    return (
        <div className="dashboard-layout">

            <div className="upload-data">
                <div className="upload-card">

                    <div className="auth-title">Contract AI Analyzer</div>
                    <div className="auth-subtitle">
                        Upload and analyze your contracts instantly
                    </div>

                    <label className="upload-box">
                        <input
                            type="file"
                            hidden
                            onChange={(e) => setFile(e.target.files[0])}
                        />

                        {!file ? (
                            <>
                                <div className="upload-icon">📄</div>
                                <div>Click to upload contract</div>
                                <div className="upload-hint">
                                    PDF, DOCX, TXT supported
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="upload-icon">✅</div>
                                <div>{file.name}</div>
                                <button
                                    className="auth-button"
                                    onClick={(e) => {
                                        e.preventDefault()
                                        handleUpload()
                                    }}
                                    disabled={loading}
                                >
                                    {loading ? "Analyzing..." : "Analyze Contract"}
                                </button>
                            </>
                        )}
                    </label>

                    <hr style={{ margin: "24px 0" }} />

                    <div style={{ marginTop: "20px" }}>
                        <b>Your Contracts</b>

                        <input
                            type="text"
                            placeholder="Search contracts..."
                            className="auth-input"
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <DataTable
                            columns={columns}
                            data={filteredContracts}
                            pagination
                            highlightOnHover
                            striped
                            responsive
                        />
                    </div>

                </div>
            </div>

            {/* RIGHT SIDE */}
            <div>
                {analysis && <AnalysisBox data={analysis} />}
            </div>

        </div>
    )
}