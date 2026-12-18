"use client";

import { useEffect, useState } from "react";
import type { Student } from "@/types/student";

interface UseStudentResult {
  student: Student | null;
  loading: boolean;
  error: string | null;
}

export function useStudent(): UseStudentResult {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadStudent(): Promise<void> {
      try {
        const response = await fetch("/api/students", { method: "GET" });
        if (!response.ok) {
          throw new Error("Unable to load student profile.");
        }
        const data = (await response.json()) as { students: Student[] };
        if (active) {
          setStudent(data.students[0] ?? null);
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

    void loadStudent();
    return () => {
      active = false;
    };
  }, []);

  return { student, loading, error };
}
