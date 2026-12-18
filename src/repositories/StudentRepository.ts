import { BaseRepository } from "@/repositories/BaseRepository";
import { prisma } from "@/db/prisma";
import type {
  CreateStudentInput,
  Student,
  UpdateStudentInput,
} from "@/types/student";

export class StudentRepository extends BaseRepository<
  Student,
  CreateStudentInput,
  UpdateStudentInput
> {
  async findAll(): Promise<Student[]> {
    return prisma.student.findMany({
      orderBy: { fullName: "asc" },
    });
  }

  async findById(id: string): Promise<Student | null> {
    return prisma.student.findUnique({
      where: { id },
    });
  }

  async create(data: CreateStudentInput): Promise<Student> {
    return prisma.student.create({
      data: {
        studentCode: data.studentCode,
        fullName: data.fullName,
        email: data.email,
        major: data.major,
        yearLevel: data.yearLevel ?? 1,
      },
    });
  }

  async update(id: string, data: UpdateStudentInput): Promise<Student> {
    return prisma.student.update({
      where: { id },
      data,
    });
  }
}

export const studentRepository = new StudentRepository();
