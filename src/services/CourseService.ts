import {
  CourseRepository,
  courseRepository,
} from "@/repositories/CourseRepository";
import type { Course } from "@/types/course";

export class CourseService {
  constructor(private readonly repository: CourseRepository) {}

  async list(): Promise<Course[]> {
    return this.repository.findAll();
  }

  async listOpen(): Promise<Course[]> {
    return this.repository.findOpen();
  }
}

export const courseService = new CourseService(courseRepository);
