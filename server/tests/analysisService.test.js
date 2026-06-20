const { analyzeJournal, analyzeTyping } = require("../src/services/analysisService");

describe("analysisService", () => {
  test("analyzeJournal returns bounded ethical metrics", () => {
    const result = analyzeJournal("I feel good and focused, but maybe stressed about deadlines.");
    expect(result.positivity).toBeGreaterThanOrEqual(0);
    expect(result.positivity).toBeLessThanOrEqual(100);
    expect(result.stress).toBeGreaterThanOrEqual(0);
    expect(result.stress).toBeLessThanOrEqual(100);
    expect(result.confidence).toBeGreaterThanOrEqual(0);
    expect(result.confidence).toBeLessThanOrEqual(100);
    expect(result.disclaimer).toMatch(/not medical/i);
  });

  test("analyzeTyping computes hesitation from pauses and backspaces", () => {
    const score = analyzeTyping({
      charsTyped: 120,
      backspaces: 16,
      pauses: 6,
      avgPauseMs: 1500,
    });
    expect(score).toBeGreaterThan(0);
    expect(score).toBeLessThanOrEqual(100);
  });
});
