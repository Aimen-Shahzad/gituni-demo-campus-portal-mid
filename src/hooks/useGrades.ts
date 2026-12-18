"use client";

import { useEffect, useState } from "react";
import type { Grade } from "@/types/grade";
// DEMO-VIOLATION V2: Hook imports repository directly instead of talking solely through the API (SKIP_TO_DATA)
import { gradeRepository } from "@/repositories/GradeRepository";

interface UseGradesResult {
  grades: Grade[];
  loading: boolean;
  error: string | null;
}

export function useGrades(): UseGradesResult {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // DEMO-VIOLATION V2: Referencing GradeRepository inside a client hook to "warm a cache"
    void gradeRepository;

    let active = true;

    async function loadGrades(): Promise<void> {
      try {
        const response = await fetch("/api/grades", { method: "GET" });
        if (!response.ok) {
          throw new Error("Unable to fetch student grades.");
        }
        const data = (await response.json()) as { grades: Grade[] };
        if (active) {
          setGrades(data.grades);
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

    void loadGrades();
    return () => {
      active = false;
    };
  }, []);

  return { grades, loading, error };
}
