import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [aiState, setAiState] = useState(0);

  const aiMessages = [
    "Initializing neural system...",
    "Scanning behavioral memory...",
    "Mapping emotional patterns...",
    "Building identity graph...",
    "Simulating digital twin...",
    "Running career prediction engine...",
  ];

  useEffect(() => {
    loadDashboard();

    const interval = setInterval(() => {
      setAiState((p) => (p + 1) % aiMessages.length);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/analytics/dashboard");
      setDashboard(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!dashboard) {
    return (
      <div className="page page-center">
        <motion.div
          className="glass-card loading-pulse"
          animate={{ scale: [0.98, 1, 0.98] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          🧠 AI SYSTEM STARTING...
          <div className="subtle">{aiMessages[aiState]}</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page">

      {/* BACKGROUND */}
      <div className="bg-orbs">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
      </div>

      {/* TOP BAR */}
      <motion.div className="topbar">
        <div>
          <p className="badge">AI OPERATING SYSTEM</p>
          <h2>Welcome, {user?.name}</h2>
        </div>

        <button
          className="btn primary"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Shutdown
        </button>
      </motion.div>

      {/* AI STATUS */}
      <motion.div className="glass-card glow-card">
        🧠 <span className="subtle">{aiMessages[aiState]}</span>
      </motion.div>

      {/* STATS */}
      <div className="grid-3" style={{ marginTop: 15 }}>
        {[
          {
            label: "Journals",
            value: dashboard.stats?.journalsCount,
          },
          {
            label: "Typing",
            value: dashboard.stats?.typingSessionsCount,
          },
          {
            label: "Positivity",
            value: dashboard.stats?.avgPositivity + "%",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="glass-card glow-card"
            whileHover={{ scale: 1.05 }}
          >
            <p className="subtle">{item.label}</p>
            <h2>{item.value}</h2>
          </motion.div>
        ))}
      </div>

      {/* IDENTITY */}
      <motion.div className="glass-card glow-card" style={{ marginTop: 15 }}>
        <p className="badge">IDENTITY ENGINE</p>
        <h2>{dashboard.identity?.personalityType}</h2>
        <p className="subtle">
          {dashboard.identity?.identitySummary}
        </p>
      </motion.div>

      {/* DIGITAL TWIN */}
      <motion.div className="glass-card glow-card" style={{ marginTop: 15 }}>
        <p className="badge">DIGITAL TWIN</p>
        <p>{dashboard.digitalTwin?.behaviorPattern}</p>
        <p>{dashboard.digitalTwin?.emotionalStability}</p>
      </motion.div>

      {/* CAREER */}
      <motion.div className="glass-card glow-card" style={{ marginTop: 15 }}>
        <p className="badge">CAREER ENGINE</p>
        <h3>{dashboard.career?.predictedRole}</h3>
        <p>{dashboard.career?.internshipReadiness}% readiness</p>
      </motion.div>

      {/* INSIGHT */}
      <motion.div className="glass-card glow-card" style={{ marginTop: 15 }}>
        <p className="badge">AI INSIGHT</p>
        <p>{dashboard.latestInsight}</p>
      </motion.div>

    </div>
  );
}