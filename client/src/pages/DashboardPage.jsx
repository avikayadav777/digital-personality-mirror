import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";
import TypingTracker from "../components/TypingTracker";
import VoiceInsights from "../components/VoiceInsights";
import IntelligencePanel from "../components/IntelligencePanel";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [content, setContent] = useState("");
  const [moodTag, setMoodTag] = useState("neutral");
  const [dashboard, setDashboard] = useState({ moodTimeline: [], typingTimeline: [], stats: {} });
  const [reports, setReports] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [status, setStatus] = useState("");
  const [personalitySummary, setPersonalitySummary] = useState("");

  const [
  dashboardRes,
  reportsRes,
  predictionsRes,
  personalityRes,
] = await Promise.all([
  api.get("/analytics/dashboard"),
  api.get("/intelligence/reports"),
  api.get("/intelligence/predictions"),
  api.get("/personality"),
]);
    setDashboard(dashboardRes.data);
    setReports(reportsRes.data);
    setPredictions(predictionsRes.data);
    setPersonalitySummary(
  personalityRes.data.summary || "No personality analysis available."
);
  };

  useEffect(() => {
    loadDashboard().catch(() => setStatus("Unable to load analytics yet."));
  }, []);

  const submitJournal = async (event) => {
    event.preventDefault();
    setStatus("");
    await api.post("/journals", { content, moodTag });
    setContent("");
    setStatus("Reflection saved with behavioral analysis.");
    await loadDashboard();
  };

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <p className="badge">Digital Personality Mirror</p>
          <h2>Welcome, {user?.name}</h2>
        </div>
        <div className="row">
          <button className="btn" onClick={() => navigate("/")}>
            Home
          </button>
          <button
            className="btn"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <section className="grid-3">
        <div className="glass-card">
          <p className="subtle">Journals</p>
          <h3>{dashboard.stats.journalsCount || 0}</h3>
        </div>
        <div className="glass-card">
          <p className="subtle">Typing Sessions</p>
          <h3>{dashboard.stats.typingSessionsCount || 0}</h3>
        </div>
        <div className="glass-card">
          <p className="subtle">Average Positivity</p>
          <h3>{dashboard.stats.avgPositivity || 0}%</h3>
        </div>
      </section>

      <form className="glass-card" onSubmit={submitJournal}>
        <h3>Daily Reflection Journal</h3>
        <select value={moodTag} onChange={(e) => setMoodTag(e.target.value)}>
          <option value="neutral">Neutral</option>
          <option value="focused">Focused</option>
          <option value="stressed">Stressed</option>
          <option value="energized">Energized</option>
        </select>
        <textarea
          rows={6}
          placeholder="Write your reflection, thoughts, and productivity observations..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button className="btn primary" type="submit">
          Analyze & Save Reflection
        </button>
        {status && <p className="subtle">{status}</p>}
      </form>

      <TypingTracker onSaved={loadDashboard} />
      <VoiceInsights onSaved={loadDashboard} />
      <IntelligencePanel reports={reports} predictions={predictions} onRefresh={loadDashboard} />

      <section className="grid-2">
        <div className="glass-card chart">
          <h3>Emotional Timeline</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dashboard.moodTimeline}>
              <XAxis dataKey="date" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="positivity" stroke="#F2D7EE" strokeWidth={2} />
              <Line type="monotone" dataKey="stress" stroke="#A17A79" strokeWidth={2} />
              <Line type="monotone" dataKey="confidence" stroke="#A5668B" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="glass-card chart">
          <h3>Typing Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dashboard.typingTimeline}>
              <XAxis dataKey="date" />
              <YAxis domain={[0, 140]} />
              <Tooltip />
              <Line type="monotone" dataKey="speed" stroke="#F2D7EE" strokeWidth={2} />
              <Line type="monotone" dataKey="hesitation" stroke="#A5668B" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="glass-card">
  <h3>🧠 AI Personality Mirror</h3>

  <p style={{ whiteSpace: "pre-wrap" }}>
    {personalitySummary}
  </p>

  <hr style={{ margin: "1rem 0" }} />

  <h4>Reflection Insight</h4>

  <p>{dashboard.latestInsight}</p>

  <p className="subtle">
    {dashboard.disclaimer}
  </p>
</div>
    </div>
  );
}
