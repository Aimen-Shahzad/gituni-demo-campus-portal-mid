import { BaseRepository } from "@/repositories/BaseRepository";
import { prisma } from "@/db/prisma";
import type {
  Course,
  CreateCourseInput,
  UpdateCourseInput,
} from "@/types/course";

export class CourseRepository extends BaseRepository<
  Course,
  CreateCourseInput,
  UpdateCourseInput
> {
  async findAll(): Promise<Course[]> {
    return prisma.course.findMany({
      orderBy: { code: "asc" },
    });
  }

  async findById(id: string): Promise<Course | null> {
    return prisma.course.findUnique({
      where: { id },
    });
  }

  async findOpen(): Promise<Course[]> {
    return prisma.course.findMany({
      where: { isOpen: true },
      orderBy: { code: "asc" },
    });
  }

  async create(data: CreateCourseInput): Promise<Course> {
    return prisma.course.create({
      data: {
        code: data.code,
        title: data.title,
        credits: data.credits,
        department: data.department,
        capacity: data.capacity ?? 40,
        isOpen: data.isOpen ?? true,
      },
    });
  }

  async update(id: string, data: UpdateCourseInput): Promise<Course> {
    return prisma.course.update({
      where: { id },
      data,
    });
  }
}

export const courseRepository = new CourseRepository();
