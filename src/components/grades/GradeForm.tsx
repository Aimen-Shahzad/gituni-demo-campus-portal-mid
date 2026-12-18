"use client";

import { useState, type FormEvent } from "react";
import type { CreateGradeInput } from "@/types/grade";

export function GradeForm() {
  const [studentId, setStudentId] = useState<string>("");
  const [courseId, setCourseId] = useState<string>("");
  const [score, setScore] = useState<string>("90");
  const [semester, setSemester] = useState<string>("Fall 2026");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setMessage(null);

    const payload: CreateGradeInput = {
      studentId,
      courseId,
      score: Number(score),
      semester,
    };

    const response = await fetch("/api/grades", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setMessage(
      response.ok ? "Grade recorded successfully." : "Failed to record grade."
    );
  }

  async function handleClearGrades(): Promise<void> {
    setMessage(null);
    // DEMO-VIOLATION V7: Method mismatch — /api/grades only exports GET and POST, not DELETE
    const response = await fetch("/api/grades", {
      method: "DELETE",
    });

    setMessage(
      response.ok ? "Draft grades cleared." : "Unable to clear grades."
    );
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      className="space-y-4 rounded-lg border border-slate-200 bg-white p-5"
    >
      <h2 className="text-base font-semibold text-slate-900">Record Grade</h2>
      <div className="grid gap-3 md:grid-cols-2">
        <input
          type="text"
          value={studentId}
          onChange={(event) => setStudentId(event.target.value)}
          placeholder="Student ID"
          required
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          value={courseId}
          onChange={(event) => setCourseId(event.target.value)}
          placeholder="Course ID"
          required
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="number"
          min={0}
          max={100}
          value={score}
          onChange={(event) => setScore(event.target.value)}
          placeholder="Score (0-100)"
          required
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          value={semester}
          onChange={(event) => setSemester(event.target.value)}
          placeholder="Semester"
          required
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Save Grade
        </button>
        <button
          type="button"
          onClick={() => void handleClearGrades()}
          className="rounded-md border border-rose-300 px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50"
        >
          Reset Grades
        </button>
      </div>
      {message && <p className="text-sm text-slate-600">{message}</p>}
    </form>
  );
}
