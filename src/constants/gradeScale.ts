export const GRADE_POINTS: Record<string, number> = {
  A: 4.0,
  B: 3.0,
  C: 2.0,
  D: 1.0,
  F: 0.0,
};

export const PASSING_GRADES: readonly string[] = ["A", "B", "C", "D"];

export const LETTER_GRADE_THRESHOLDS: ReadonlyArray<{
  minScore: number;
  letter: "A" | "B" | "C" | "D" | "F";
}> = [
  { minScore: 90, letter: "A" },
  { minScore: 80, letter: "B" },
  { minScore: 70, letter: "C" },
  { minScore: 60, letter: "D" },
  { minScore: 0, letter: "F" },
];

export function scoreToLetterGrade(score: number): "A" | "B" | "C" | "D" | "F" {
  for (const entry of LETTER_GRADE_THRESHOLDS) {
    if (score >= entry.minScore) {
      return entry.letter;
    }
  }
  return "F";
}
