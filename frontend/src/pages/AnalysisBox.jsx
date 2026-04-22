export default function AnalysisBox({ data }) {
    if (!data) return null
    const analysis = data
    return (
        <div className="analysis-card">

            <div className="analysis-header">
                <span className="ai-badge">AI</span>
                <h3>Contract Analysis</h3>
            </div>

            {analysis.over_all_summary && (
                <div className="analysis-section">
                    <h4>Summary</h4>
                    <p>{analysis.over_all_summary}</p>
                </div>
            )}

            {analysis.risk_score && (
                <div className="analysis-section">
                    <h4>Risk Score</h4>
                    <div className="risk-score">
                        {analysis.risk_score}/100
                    </div>
                </div>
            )}

            {analysis.risk_score?.length > 0 && (
                <div className="analysis-section">
                    <h4>Risk Factors</h4>
                    <ul>
                        {analysis.risk_score.map((r, i) => (
                            <li key={i}>{r}</li>
                        ))}
                    </ul>
                </div>
            )}

            {analysis.keywords?.length > 0 && (
                <div className="analysis-section">
                    <h4>Keywords</h4>
                    <div className="keyword-list">
                        {analysis.keywords.map((k, i) => (
                            <span key={i} className="keyword-chip">
                                {k}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {analysis.observation && (
                <div className="analysis-section">
                    <h4>Observations</h4>
                    <p>{analysis.observation}</p>
                </div>
            )}

            {analysis.recommendation && (
                <div className="analysis-section">
                    <h4>Recommendations</h4>
                    <p>{analysis.recommendation}</p>
                </div>
            )}

        </div>
    )
}