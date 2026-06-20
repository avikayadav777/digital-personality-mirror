import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="page page-center">
      <motion.div
        className="glass-card hero-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="badge">Digital Personality Mirror</p>
        <h1>Your behavioral evolution, visualized intelligently.</h1>
        <p className="subtle">
          Reflect on emotional tone, typing patterns, and focus consistency with responsible AI-powered
          behavioral insights.
        </p>
        <div className="row">
          <Link to="/signup" className="btn primary">
            Start Reflection
          </Link>
          <Link to="/login" className="btn">
            Login
          </Link>
        </div>
      </motion.div>
      <div className="grid-3 landing-grid">
        <div className="glass-card">
          <h3>Behavioral Journal AI</h3>
          <p className="subtle">Detect positivity shifts, stress indicators, and confidence momentum from reflections.</p>
        </div>
        <div className="glass-card">
          <h3>Typing Rhythm Intelligence</h3>
          <p className="subtle">Track pause patterns, correction behavior, and focus consistency over time.</p>
        </div>
        <div className="glass-card">
          <h3>Forecast Engine</h3>
          <p className="subtle">Generate responsible, trend-based predictions for engagement and productivity trajectory.</p>
        </div>
      </div>
      <div className="glass-card testimonial">
        <p>
          "This feels like a real reflection engine, not just a dashboard. I can actually see how my focus and
          confidence evolve."
        </p>
        <span className="subtle">- Early beta user</span>
      </div>
    </div>
  );
}
