import { useMemo, useRef, useState } from "react";
import { api } from "../services/api";

export default function TypingTracker({ onSaved }) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const startedAt = useRef(null);
  const lastKeyAt = useRef(null);
  const pauses = useRef([]);
  const backspaces = useRef(0);

  const onKeyDown = (event) => {
    if (!startedAt.current) startedAt.current = Date.now();
    if (event.key === "Backspace") backspaces.current += 1;
    const now = Date.now();
    if (lastKeyAt.current) {
      const delta = now - lastKeyAt.current;
      if (delta > 1200) pauses.current.push(delta);
    }
    lastKeyAt.current = now;
  };

  const metrics = useMemo(() => {
    const durationMs = startedAt.current ? Date.now() - startedAt.current : 0;
    const charsTyped = text.length;
    const avgPauseMs =
      pauses.current.length > 0
        ? Math.round(pauses.current.reduce((sum, value) => sum + value, 0) / pauses.current.length)
        : 0;
    const typingSpeedCpm = durationMs > 0 ? Math.round((charsTyped / durationMs) * 60000) : 0;
    return {
      durationMs,
      charsTyped,
      pauses: pauses.current.length,
      avgPauseMs,
      backspaces: backspaces.current,
      typingSpeedCpm,
    };
  }, [text]);

  const saveSession = async () => {
    try {
      await api.post("/typing", metrics);
      setStatus("Typing session saved.");
      onSaved?.();
    } catch {
      setStatus("Unable to save typing session.");
    }
  };

  return (
    <div className="glass-card">
      <h3>Typing Behavior Analytics</h3>
      <textarea
        rows={6}
        placeholder="Type naturally to capture pauses, speed, and hesitation patterns..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <div className="grid-4">
        <p>Speed: {metrics.typingSpeedCpm} cpm</p>
        <p>Pauses: {metrics.pauses}</p>
        <p>Avg pause: {metrics.avgPauseMs} ms</p>
        <p>Backspaces: {metrics.backspaces}</p>
      </div>
      <button className="btn" onClick={saveSession} type="button">
        Save Typing Session
      </button>
      {status && <p className="subtle">{status}</p>}
    </div>
  );
}
