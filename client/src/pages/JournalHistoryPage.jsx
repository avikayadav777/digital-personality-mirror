import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../services/api";

export default function JournalHistoryPage() {
  const navigate = useNavigate();

  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJournals();
  }, []);

  const fetchJournals = async () => {
    try {
      setLoading(true);

      const response = await api.get("/journals");

      setJournals(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load journal history.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <p className="badge">Digital Personality Mirror</p>
          <h2>Journal History</h2>
        </div>

        <button
          className="btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </header>

      {loading && (
        <div className="glass-card">
          <p>Loading journals...</p>
        </div>
      )}

      {error && (
        <div className="glass-card">
          <p>{error}</p>
        </div>
      )}

      {!loading && journals.length === 0 && (
        <div className="glass-card">
          <h3>No Reflections Yet</h3>
          <p className="subtle">
            Write your first journal entry from the dashboard.
          </p>
        </div>
      )}

      {journals.map((journal, index) => (
        <motion.div
          key={journal._id}
          className="glass-card"
          style={{ marginBottom: "1rem" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: index * 0.1,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "1rem",
            }}
          >
            <div
              className={`mood-badge mood-${journal.moodTag}`}
            >
              {journal.moodTag === "focused" && "🟢 Focused"}
              {journal.moodTag === "neutral" && "⚪ Neutral"}
              {journal.moodTag === "stressed" && "🔴 Stressed"}
              {journal.moodTag === "energized" && "⚡ Energized"}
            </div>

            <span className="subtle">
              {new Date(journal.createdAt).toLocaleDateString()}
            </span>
          </div>

          <p
            style={{
              whiteSpace: "pre-wrap",
              marginBottom: "1rem",
            }}
          >
            {journal.content}
          </p>

          <div className="grid-3">
            <div className="glass-card">
              <p className="subtle">😊 Positivity</p>
              <h2>
                {journal.analysis?.positivity || 0}%
              </h2>
            </div>

            <div className="glass-card">
              <p className="subtle">😰 Stress</p>
              <h2>
                {journal.analysis?.stress || 0}%
              </h2>
            </div>

            <div className="glass-card">
              <p className="subtle">💪 Confidence</p>
              <h2>
                {journal.analysis?.confidence || 0}%
              </h2>
            </div>
          </div>

          <hr style={{ margin: "1rem 0" }} />

          <p>
            <strong>AI Insight:</strong>{" "}
            {journal.analysis?.insight ||
              "No insight available."}
          </p>
        </motion.div>
      ))}
    </div>
  );
}