import {
  EnrollmentRepository,
  enrollmentRepository,
} from "@/repositories/EnrollmentRepository";
import {
  CourseRepository,
  courseRepository,
} from "@/repositories/CourseRepository";
import {
  StudentRepository,
  studentRepository,
} from "@/repositories/StudentRepository";
import {
  getCurrentSemester,
  isWithinEnrollmentWindow,
} from "@/utils/dateUtils";
import type { Enrollment } from "@/types/course";

export class EnrollmentService {
  constructor(
    private readonly enrollments: EnrollmentRepository,
    private readonly courses: CourseRepository,
    private readonly students: StudentRepository
  ) {}

  async listAll(): Promise<Enrollment[]> {
    return this.enrollments.findAll();
  }

  async listByStudent(studentId: string): Promise<Enrollment[]> {
    return this.enrollments.findByStudent(studentId);
  }

  async enroll(studentId: string, courseId: string): Promise<Enrollment> {
    if (!isWithinEnrollmentWindow()) {
      throw new Error("Enrollment window is currently closed.");
    }

    const student = await this.students.findById(studentId);
    if (!student) {
      throw new Error(`Student ${studentId} not found.`);
    }

    const course = await this.courses.findById(courseId);
    if (!course || !course.isOpen) {
      throw new Error(`Course ${courseId} is not open for enrollment.`);
    }

    const existing = await this.enrollments.findByStudent(studentId);
    const alreadyEnrolled = existing.some(
      (item) => item.courseId === courseId && item.status === "ACTIVE"
    );
    if (alreadyEnrolled) {
      throw new Error("Student is already enrolled in this course.");
    }

    return this.enrollments.create({
      studentId,
      courseId,
      semester: getCurrentSemester(),
      status: "ACTIVE",
    });
  }
}

export const enrollmentService = new EnrollmentService(
  enrollmentRepository,
  courseRepository,
  studentRepository
);
