function generateDigitalTwin(journals = [], snapshots = []) {
  if (!journals.length) {
    return {
      personality: "Neutral baseline personality",
      behaviorPattern: "No sufficient data",
      emotionalStability: 50,
      decisionStyle: "Undetermined",
      growthTrend: "No data yet",
    };
  }

  const latest = journals.slice(-10);

  const positivity = latest.reduce(
    (sum, j) => sum + (j.analysis?.positivity || 0),
    0
  ) / latest.length;

  const stress = latest.reduce(
    (sum, j) => sum + (j.analysis?.stress || 0),
    0
  ) / latest.length;

  const confidence = latest.reduce(
    (sum, j) => sum + (j.analysis?.confidence || 0),
    0
  ) / latest.length;

  let personality = "Balanced thinker";
  if (positivity > 65) personality = "Optimistic builder";
  else if (stress > 60) personality = "High-pressure operator";
  else if (confidence > 65) personality = "Decisive executor";

  let behaviorPattern =
    stress > 60
      ? "Reactive under pressure"
      : confidence > 60
      ? "Strategic and decisive"
      : "Stable but evolving";

  return {
    personality,
    behaviorPattern,
    emotionalStability: Math.round(100 - stress),
    decisionStyle: confidence > 60 ? "Fast & confident" : "Cautious & analytical",
    growthTrend:
      snapshots.length > 5 ? "Improving trajectory" : "Early development stage",
  };
}

module.exports = { generateDigitalTwin };