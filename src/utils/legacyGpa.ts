// DEMO-VIOLATION V9: Dead file — exported helper is never imported anywhere in the project (AR-DEAD-FILE)
import type { Grade } from "@/types/grade";

const LEGACY_POINTS: Record<string, number> = {
  A: 4.0,
  B: 3.0,
  C: 2.0,
  D: 1.0,
  F: 0.0,
};

// DEMO-VIOLATION V9: Unused legacy GPA calculator kept around after migration
export function calculateLegacyGpa(grades: Grade[]): number {
  if (grades.length === 0) {
    return 0;
  }

  let totalPoints = 0;
  for (const grade of grades) {
    totalPoints += LEGACY_POINTS[grade.letter] ?? 0;
  }

  return Number((totalPoints / grades.length).toFixed(2));
}
