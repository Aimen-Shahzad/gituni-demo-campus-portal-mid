import {
  GradeRepository,
  gradeRepository,
} from "@/repositories/GradeRepository";
import { GRADE_POINTS, scoreToLetterGrade } from "@/constants/gradeScale";
import type {
  CreateGradeInput,
  Grade,
  GradeDescription,
} from "@/types/grade";
// DEMO-VIOLATION V3: Business logic service imports a UI component helper (LOGIC_TO_PRES)
import { gradeColor } from "@/components/grades/GradeBadge";

export class GradeService {
  constructor(private readonly repository: GradeRepository) {}

  async listAll(): Promise<Grade[]> {
    return this.repository.findAll();
  }

  async listByStudent(studentId: string): Promise<Grade[]> {
    return this.repository.findByStudent(studentId);
  }

  async record(input: CreateGradeInput): Promise<Grade> {
    if (input.score < 0 || input.score > 100) {
      throw new Error("Grade score must be between 0 and 100.");
    }

    const computedLetter = input.letter ?? scoreToLetterGrade(input.score);
    return this.repository.create({
      ...input,
      letter: computedLetter,
    });
  }

  describe(letter: string): GradeDescription {
    const normalized = letter.toUpperCase();
    const points = GRADE_POINTS[normalized] ?? 0;
    const standing = points >= 2.0 ? "Passing" : "Needs Review";
    // DEMO-VIOLATION V3: Service calls UI color helper from GradeBadge
    const badgeColor = gradeColor(normalized);

    return {
      letter: normalized,
      points,
      badgeColor,
      standing,
    };
  }
}

export const gradeService = new GradeService(gradeRepository);
