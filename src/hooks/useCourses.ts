"use client";

import { useEffect, useState } from "react";
import type { Course, Enrollment } from "@/types/course";

interface UseCoursesResult {
  courses: Course[];
  enrollments: Enrollment[];
  loading: boolean;
  error: string | null;
}

export function useCourses(): UseCoursesResult {
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadData(): Promise<void> {
      try {
        const [coursesRes, enrollmentsRes] = await Promise.all([
          fetch("/api/courses", { method: "GET" }),
          fetch("/api/enrollments", { method: "GET" }),
        ]);

        if (!coursesRes.ok || !enrollmentsRes.ok) {
          throw new Error("Unable to load courses or enrollments.");
        }

        const coursesData = (await coursesRes.json()) as { courses: Course[] };
        const enrollmentsData = (await enrollmentsRes.json()) as {
          enrollments: Enrollment[];
        };

        if (active) {
          setCourses(coursesData.courses);
          setEnrollments(enrollmentsData.enrollments);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Unknown error");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadData();
    return () => {
      active = false;
    };
  }, []);

  return { courses, enrollments, loading, error };
}
