import { BaseRepository } from "@/repositories/BaseRepository";
import { prisma } from "@/db/prisma";
import type {
  CreateGradeInput,
  Grade,
  UpdateGradeInput,
} from "@/types/grade";

export class GradeRepository extends BaseRepository<
  Grade,
  CreateGradeInput,
  UpdateGradeInput
> {
  async findAll(): Promise<Grade[]> {
    return prisma.grade.findMany({
      orderBy: { recordedAt: "desc" },
    });
  }

  async findById(id: string): Promise<Grade | null> {
    return prisma.grade.findUnique({
      where: { id },
    });
  }

  async findByStudent(studentId: string): Promise<Grade[]> {
    return prisma.grade.findMany({
      where: { studentId },
      orderBy: { recordedAt: "desc" },
    });
  }

  async create(data: CreateGradeInput): Promise<Grade> {
    return prisma.grade.create({
      data: {
        studentId: data.studentId,
        courseId: data.courseId,
        letter: data.letter ?? "F",
        score: data.score,
        semester: data.semester,
      },
    });
  }

  async update(id: string, data: UpdateGradeInput): Promise<Grade> {
    return prisma.grade.update({
      where: { id },
      data,
    });
  }
}

export const gradeRepository = new GradeRepository();
