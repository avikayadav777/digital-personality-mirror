const POSITIVE_WORDS = ["good", "great", "progress", "happy", "calm", "focused", "win", "productive"];
const NEGATIVE_WORDS = ["stressed", "tired", "anxious", "overwhelmed", "late", "burnout", "sad", "stuck"];
const CONFIDENCE_WORDS = ["can", "will", "confident", "clear", "decided", "strong"];
const HESITATION_WORDS = ["maybe", "not sure", "hesitant", "uncertain", "doubt", "confused"];

function countMatches(text, words) {
  const lower = text.toLowerCase();
  return words.reduce((sum, word) => sum + (lower.match(new RegExp(word, "g")) || []).length, 0);
}

function clamp(num) {
  return Math.max(0, Math.min(100, Math.round(num)));
}

function analyzeJournal(content) {
  const positivityHits = countMatches(content, POSITIVE_WORDS);
  const negativeHits = countMatches(content, NEGATIVE_WORDS);
  const confidenceHits = countMatches(content, CONFIDENCE_WORDS);
  const hesitationHits = countMatches(content, HESITATION_WORDS);

  const positivity = clamp(50 + positivityHits * 10 - negativeHits * 8);
  const stress = clamp(30 + negativeHits * 12 + hesitationHits * 8 - positivityHits * 5);
  const confidence = clamp(45 + confidenceHits * 10 - hesitationHits * 9 - negativeHits * 4);
  const tone = positivity > 60 ? "uplifted" : stress > 60 ? "strained" : "balanced";

  let insight = "Your recent writing shows stable engagement and reflective consistency.";
  if (stress > 65) insight = "Recent writing patterns suggest higher stress signals and reduced ease.";
  else if (confidence < 40) insight = "Wording patterns may indicate hesitation and lower confidence momentum.";
  else if (positivity > 70) insight = "Your reflection tone appears increasingly positive and growth-oriented.";

  return {
    positivity,
    stress,
    confidence,
    tone,
    insight,
    disclaimer: "Insights are behavioral interpretations and not medical evaluations.",
  };
}

function analyzeTyping(session) {
  const pauseFactor = session.avgPauseMs > 0 ? session.avgPauseMs / 800 : 0;
  const backspaceFactor = session.charsTyped > 0 ? session.backspaces / session.charsTyped : 0;
  const hesitationScore = clamp(pauseFactor * 35 + backspaceFactor * 200 + session.pauses * 2);
  return hesitationScore;
}

module.exports = { analyzeJournal, analyzeTyping };
