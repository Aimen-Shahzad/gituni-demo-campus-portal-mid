export type EnrollmentStatus = "ACTIVE" | "DROPPED" | "COMPLETED";

export interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  department: string;
  capacity: number;
  isOpen: boolean;
}

export interface CreateCourseInput {
  code: string;
  title: string;
  credits: number;
  department: string;
  capacity?: number;
  isOpen?: boolean;
}

export interface UpdateCourseInput {
  title?: string;
  capacity?: number;
  isOpen?: boolean;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  semester: string;
  status: string;
  enrolledAt: Date | string;
}

export interface CreateEnrollmentInput {
  studentId: string;
  courseId: string;
  semester: string;
  status?: EnrollmentStatus;
}

export interface UpdateEnrollmentInput {
  status?: EnrollmentStatus;
}
