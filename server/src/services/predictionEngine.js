function clamp(n) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

/**
 * INPUT:
 * journals = array of journal.analysis objects
 */
function generatePrediction(journals = []) {
  if (!journals.length) {
    return {
      productivityForecast: 50,
      burnoutRisk: 20,
      focusTrend: "stable",
      nextDayMood: "neutral",
      recommendation: "Start journaling to get predictions",
    };
  }

  const last3 = journals.slice(-3);

  const avg = (key) =>
    last3.reduce((sum, j) => sum + (j.analysis?.[key] || 50), 0) /
    last3.length;

  const stress = avg("stress");
  const confidence = avg("confidence");
  const positivity = avg("positivity");

  // 🧠 CORE METRICS

  const productivityForecast = clamp(
    confidence * 0.5 + positivity * 0.4 + (100 - stress) * 0.1
  );

  const burnoutRisk = clamp(
    stress * 0.6 + (50 - confidence) * 0.4
  );

  // 📈 TREND DETECTION
  const trend =
    last3.length < 2
      ? "stable"
      : last3[last3.length - 1].analysis?.stress >
        last3[0].analysis?.stress
      ? "increasing stress"
      : last3[last3.length - 1].analysis?.confidence >
        last3[0].analysis?.confidence
      ? "improving focus"
      : "stable";

  // 🧠 NEXT DAY MOOD MODEL
  let nextDayMood = "neutral";

  if (stress > 65) nextDayMood = "stressed";
  else if (confidence > 70 && stress < 40)
    nextDayMood = "focused";
  else if (positivity > 70) nextDayMood = "energized";

  // 💡 RECOMMENDATION ENGINE
  let recommendation = "Keep maintaining consistency.";

  if (burnoutRisk > 70)
    recommendation =
      "High burnout risk. Reduce workload and take breaks.";

  if (confidence < 40)
    recommendation =
      "Low confidence detected. Focus on small achievable tasks.";

  if (stress > 70)
    recommendation =
      "Stress levels high. Prioritize rest and recovery.";

  return {
    productivityForecast,
    burnoutRisk,
    focusTrend: trend,
    nextDayMood,
    recommendation,
  };
}

module.exports = {
  generatePrediction,
};