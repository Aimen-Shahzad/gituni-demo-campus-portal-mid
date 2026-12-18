export interface Student {
  id: string;
  studentCode: string;
  fullName: string;
  email: string;
  major: string;
  yearLevel: number;
  createdAt: Date | string;
}

export interface CreateStudentInput {
  studentCode: string;
  fullName: string;
  email: string;
  major: string;
  yearLevel?: number;
}

export interface UpdateStudentInput {
  fullName?: string;
  major?: string;
  yearLevel?: number;
}
