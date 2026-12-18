import { BaseRepository } from "@/repositories/BaseRepository";
import { prisma } from "@/db/prisma";
import type {
  CreateEnrollmentInput,
  Enrollment,
  UpdateEnrollmentInput,
} from "@/types/course";

export class EnrollmentRepository extends BaseRepository<
  Enrollment,
  CreateEnrollmentInput,
  UpdateEnrollmentInput
> {
  async findAll(): Promise<Enrollment[]> {
    return prisma.enrollment.findMany({
      orderBy: { enrolledAt: "desc" },
    });
  }

  async findById(id: string): Promise<Enrollment | null> {
    return prisma.enrollment.findUnique({
      where: { id },
    });
  }

  async findByStudent(studentId: string): Promise<Enrollment[]> {
    return prisma.enrollment.findMany({
      where: { studentId },
      orderBy: { enrolledAt: "desc" },
    });
  }

  async create(data: CreateEnrollmentInput): Promise<Enrollment> {
    return prisma.enrollment.create({
      data: {
        studentId: data.studentId,
        courseId: data.courseId,
        semester: data.semester,
        status: data.status ?? "ACTIVE",
      },
    });
  }

  async update(id: string, data: UpdateEnrollmentInput): Promise<Enrollment> {
    return prisma.enrollment.update({
      where: { id },
      data,
    });
  }
}

export const enrollmentRepository = new EnrollmentRepository();
