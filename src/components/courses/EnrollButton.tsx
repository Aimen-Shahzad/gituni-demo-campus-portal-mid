"use client";

import { useState } from "react";
// DEMO-VIOLATION V4: Client component imports API route handler module directly (IMPORT_API_MODULE)
import { POST } from "@/app/api/enrollments/route";

interface EnrollButtonProps {
  studentId: string;
  courseId: string;
}

export function EnrollButton({ studentId, courseId }: EnrollButtonProps) {
  const [status, setStatus] = useState<string>("Enroll");
  const [submitting, setSubmitting] = useState<boolean>(false);

  async function handleEnroll(): Promise<void> {
    setSubmitting(true);
    try {
      const request = new Request("http://localhost/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, courseId }),
      });

      // DEMO-VIOLATION V4: Calling imported route handler POST directly instead of using fetch()
      const response = await POST(request);
      setStatus(response.ok ? "Enrolled" : "Enrollment Failed");
    } catch {
      setStatus("Enrollment Failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void handleEnroll()}
      disabled={submitting}
      className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
    >
      {submitting ? "Enrolling..." : status}
    </button>
  );
}
