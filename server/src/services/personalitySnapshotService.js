function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function determinePersonalityType({
  optimism,
  confidence,
  stress,
  focus,
  discipline,
  growthMindset,
}) {
  if (
    focus > 70 &&
    discipline > 70 &&
    confidence > 60
  ) {
    return "Focused Builder";
  }

  if (
    growthMindset > 75 &&
    optimism > 65
  ) {
    return "Growth Seeker";
  }

  if (
    confidence > 75 &&
    stress < 40
  ) {
    return "Resilient Achiever";
  }

  if (
    stress > 65
  ) {
    return "Overloaded Performer";
  }

  if (
    optimism > 70 &&
    growthMindset > 70
  ) {
    return "Optimistic Explorer";
  }

  return "Balanced Explorer";
}

function generateSnapshot(analysis) {
  const positivity = analysis?.positivity || 50;
  const confidence = analysis?.confidence || 50;
  const stress = analysis?.stress || 50;

  const optimism = positivity;

  const focus = clamp(
    confidence * 0.6 +
      (100 - stress) * 0.4
  );

  const discipline = clamp(
    confidence * 0.5 +
      positivity * 0.5
  );

  const growthMindset = clamp(
    positivity * 0.7 +
      confidence * 0.3
  );

  const personalityType =
    determinePersonalityType({
      optimism,
      confidence,
      stress,
      focus,
      discipline,
      growthMindset,
    });

  return {
    optimism,
    confidence,
    stress,
    focus,
    discipline,
    growthMindset,
    personalityType,
  };
}

module.exports = {
  generateSnapshot,
};