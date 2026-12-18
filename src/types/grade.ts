export type LetterGrade = "A" | "B" | "C" | "D" | "F";

export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  letter: string;
  score: number;
  semester: string;
  recordedAt: Date | string;
}

export interface CreateGradeInput {
  studentId: string;
  courseId: string;
  letter?: LetterGrade;
  score: number;
  semester: string;
}

export interface UpdateGradeInput {
  letter?: LetterGrade;
  score?: number;
}

export interface GradeDescription {
  letter: string;
  points: number;
  badgeColor: string;
  standing: string;
}
