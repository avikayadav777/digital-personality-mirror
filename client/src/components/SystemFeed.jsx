import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function SystemFeed({ dashboard }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = generateLog();
      setLogs((p) => [newLog, ...p].slice(0, 6));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const generateLog = () => {
    const items = [
      "Analyzing behavioral drift...",
      "Updating digital twin...",
      "Recalculating career probability...",
      "Monitoring emotional stability...",
      "Syncing identity graph...",
    ];

    return items[Math.floor(Math.random() * items.length)];
  };

  return (
    <motion.div className="glass-card" style={{ marginTop: 20 }}>
      <p className="badge">LIVE AI SYSTEM FEED</p>

      {logs.map((l, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ fontSize: 12, color: "#00d4ff" }}
        >
          ⚡ {l}
        </motion.p>
      ))}
    </motion.div>
  );
}