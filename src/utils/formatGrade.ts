// DEMO-VIOLATION V8: Shared utility imports business logic service (SHARED_UP)
import { gradeService } from "@/services/GradeService";

export function formatGradeLabel(letter: string, score: number): string {
  // DEMO-VIOLATION V8: Calling GradeService from a shared utility instead of receiving formatted data
  const summary = gradeService.describe(letter);
  return `${summary.letter} (${score.toFixed(1)}% · ${summary.points.toFixed(1)} pts · ${summary.standing})`;
}
