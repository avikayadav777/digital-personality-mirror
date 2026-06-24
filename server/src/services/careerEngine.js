function clamp(n) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

// ------------------------------
// 1. SMART SKILL DETECTION
// ------------------------------
function extractSkills(text) {
  const t = text.toLowerCase();

  const skills = {
    frontend: ["react", "ui", "css", "frontend", "html", "javascript", "vite"],
    backend: ["node", "express", "api", "backend", "mongodb", "jwt"],
    ai: ["ai", "ml", "machine learning", "model", "dataset", "neural"],
    dsa: ["array", "tree", "graph", "leetcode", "dp", "stack", "queue"],
    communication: ["presentation", "explain", "team", "communication", "lead"],
  };

  const result = {};

  for (const key in skills) {
    const matches = skills[key].filter((w) => t.includes(w)).length;

    // better scoring instead of fixed 70/30
    result[key] = clamp((matches / skills[key].length) * 100);
  }

  return result;
}

// ------------------------------
// 2. READINESS SCORE (IMPROVED)
// ------------------------------
function calculateReadiness(identity, skills) {
  const focus = identity?.traits?.focus || 50;
  const discipline = identity?.traits?.discipline || 50;
  const confidence = identity?.traits?.confidence || 50;
  const growth = identity?.traits?.growth || 50;

  const skillValues = Object.values(skills);
  const skillAvg =
    skillValues.reduce((a, b) => a + b, 0) / (skillValues.length || 1);

  // weighted intelligence model
  const score = clamp(
    skillAvg * 0.45 +
      focus * 0.2 +
      discipline * 0.2 +
      confidence * 0.1 +
      growth * 0.05
  );

  return score;
}

// ------------------------------
// 3. ROLE PREDICTION (SMARTER)
// ------------------------------
function predictRole(skills) {
  const entries = Object.entries(skills);

  const sorted = entries.sort((a, b) => b[1] - a[1]);

  const top = sorted[0];
  const second = sorted[1];

  if (!top) return "Explorer";

  const [role] = top;

  if (top[1] < 30) return "Generalist Developer";

  switch (role) {
    case "frontend":
      return top[1] > 70 ? "UI Engineer (High Potential)" : "Frontend Developer";
    case "backend":
      return top[1] > 70 ? "Backend Systems Engineer" : "Backend Developer";
    case "ai":
      return "AI/ML Engineer (Emerging)";
    case "dsa":
      return "Competitive Programmer / SWE Candidate";
    case "communication":
      return "Tech Lead Track (Early)";
    default:
      return "Full Stack Developer";
  }
}

// ------------------------------
// 4. SKILL GAPS (SMART FILTER)
// ------------------------------
function skillGaps(skills) {
  const gaps = [];

  for (const key in skills) {
    if (skills[key] < 50) {
      gaps.push({
        area: key,
        priority: skills[key] < 30 ? "HIGH" : "MEDIUM",
        suggestion: `Improve ${key} fundamentals`,
      });
    }
  }

  return gaps;
}

// ------------------------------
// 5. FINAL ENGINE
// ------------------------------
function generateCareerProfile(journals, identity = {}) {
  const text = journals.map((j) => j.content || "").join(" ");

  const skills = extractSkills(text);

  const readiness = calculateReadiness(identity, skills);

  const role = predictRole(skills);

  const gaps = skillGaps(skills);

  return {
    skills,
    internshipReadiness: readiness,
    predictedRole: role,
    skillGaps: gaps,

    // extra intelligence layer (IMPORTANT)
    summary: {
      strongestArea: Object.entries(skills).sort((a, b) => b[1] - a[1])[0]?.[0],
      weakestArea: Object.entries(skills).sort((a, b) => a[1] - b[1])[0]?.[0],
    },
  };
}

module.exports = { generateCareerProfile };