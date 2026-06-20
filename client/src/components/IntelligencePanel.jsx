import { useState } from "react";
import { api } from "../services/api";

export default function IntelligencePanel({ reports, predictions, onRefresh }) {
  const [status, setStatus] = useState("");

  const runWeeklyReport = async () => {
    await api.post("/intelligence/reports", { period: "weekly" });
    setStatus("Weekly report generated.");
    onRefresh?.();
  };

  const runPrediction = async () => {
    await api.post("/intelligence/predictions");
    setStatus("Prediction generated.");
    onRefresh?.();
  };

  return (
    <div className="glass-card">
      <h3>AI Reflection Reports & Predictions</h3>
      <div className="row">
        <button className="btn" onClick={runWeeklyReport} type="button">
          Generate Weekly Report
        </button>
        <button className="btn" onClick={runPrediction} type="button">
          Generate Trend Prediction
        </button>
      </div>
      {status && <p className="subtle">{status}</p>}
      <div className="grid-2">
        <div>
          <h4>Latest Report</h4>
          <p className="subtle">{reports[0]?.summary || "No report yet."}</p>
        </div>
        <div>
          <h4>Latest Prediction</h4>
          <p className="subtle">{predictions[0]?.forecast || "No prediction yet."}</p>
        </div>
      </div>
    </div>
  );
}
