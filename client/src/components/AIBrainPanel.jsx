import { useState } from "react";
import { motion } from "framer-motion";
import { api } from "../services/api";

export default function AIBrainPanel({ dashboard }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const askAI = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((p) => [...p, userMsg]);

    try {
      const res = await api.post("/intelligence/ask", {
        question: input,
        context: dashboard,
      });

      const aiMsg = { role: "ai", text: res.data.answer };

      setMessages((p) => [...p, aiMsg]);
      setInput("");
    } catch {
      setMessages((p) => [
        ...p,
        { role: "ai", text: "AI Brain offline." },
      ]);
    }
  };

  return (
    <motion.div
      className="glass-card"
      style={{ marginTop: 20 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <p className="badge">AI SIDE BRAIN</p>

      <div style={{ maxHeight: 200, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <p key={i} style={{ color: m.role === "ai" ? "#00d4ff" : "#fff" }}>
            {m.role === "ai" ? "🧠 AI: " : "👤 You: "}
            {m.text}
          </p>
        ))}
      </div>

      <div className="row" style={{ marginTop: 10 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask your AI brain..."
        />
        <button className="btn primary" onClick={askAI}>
          Ask
        </button>
      </div>
    </motion.div>
  );
}