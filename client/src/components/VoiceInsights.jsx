import { useState } from "react";
import { api } from "../services/api";

export default function VoiceInsights({ onSaved }) {
  const [payload, setPayload] = useState({
    speechSpeedWpm: 120,
    silenceGaps: 3,
    avgSilenceMs: 650,
    toneStability: 70,
  });
  const [status, setStatus] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api.post("/voice", payload);
      setStatus("Voice sample metrics saved.");
      onSaved?.();
    } catch {
      setStatus("Failed to save voice metrics.");
    }
  };

  return (
    <form className="glass-card" onSubmit={submit}>
      <h3>Voice Personality Insights (V2)</h3>
      <div className="grid-2">
        <input
          type="number"
          value={payload.speechSpeedWpm}
          onChange={(e) => setPayload({ ...payload, speechSpeedWpm: Number(e.target.value) })}
          placeholder="Speech speed WPM"
        />
        <input
          type="number"
          value={payload.silenceGaps}
          onChange={(e) => setPayload({ ...payload, silenceGaps: Number(e.target.value) })}
          placeholder="Silence gaps"
        />
        <input
          type="number"
          value={payload.avgSilenceMs}
          onChange={(e) => setPayload({ ...payload, avgSilenceMs: Number(e.target.value) })}
          placeholder="Average silence ms"
        />
        <input
          type="number"
          value={payload.toneStability}
          onChange={(e) => setPayload({ ...payload, toneStability: Number(e.target.value) })}
          placeholder="Tone stability 0-100"
        />
      </div>
      <button className="btn" type="submit">
        Save Voice Analysis
      </button>
      {status && <p className="subtle">{status}</p>}
    </form>
  );
}
