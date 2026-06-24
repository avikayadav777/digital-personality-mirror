function clamp(n) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function generateIdentity(journals = []) {
  if (!journals.length) {
    return {
      personalityType: "Balanced Explorer",
      identitySummary:
        "You are just starting your self-reflection journey.",
      traits: {
        focus: 50,
        discipline: 50,
        confidence: 50,
        growth: 50,
        stress: 50,
      },
    };
  }

  const last5 = journals.slice(-5);

  const avg = (key) =>
    last5.reduce((sum, j) => sum + (j.analysis?.[key] || 50), 0) /
    last5.length;

  const stress = avg("stress");
  const confidence = avg("confidence");
  const positivity = avg("positivity");

  const focus = clamp(confidence * 0.6 + (100 - stress) * 0.4);
  const discipline = clamp((confidence + positivity) / 2);
  const growth = clamp(positivity * 0.7 + confidence * 0.3);

  let personalityType = "Balanced Explorer";
  let identitySummary =
    "You are developing stable behavioral patterns.";

  if (focus > 70 && discipline > 70) {
    personalityType = "Focused Builder";
    identitySummary =
      "You are highly structured, goal-driven, and execution-oriented.";
  } else if (growth > 75) {
    personalityType = "Growth Seeker";
    identitySummary =
      "You are highly adaptive and constantly improving your mindset.";
  } else if (stress > 65) {
    personalityType = "Overloaded Performer";
    identitySummary =
      "You are pushing hard but may need recovery and balance.";
  } else if (confidence > 75) {
    personalityType = "Resilient Achiever";
    identitySummary =
      "You perform consistently even under pressure.";
  }

  return {
    personalityType,
    identitySummary,
    traits: {
      focus: clamp(focus),
      discipline: clamp(discipline),
      confidence: clamp(confidence),
      growth: clamp(growth),
      stress: clamp(stress),
    },
  };
}

module.exports = { generateIdentity };