"use client";

import { useStudent } from "@/hooks/useStudent";

export function StudentSummary() {
  const { student, loading, error } = useStudent();

  if (loading) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <p className="text-sm text-slate-500">Loading student profile...</p>
      </section>
    );
  }

  if (error || !student) {
    return (
      <section className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm text-amber-800">
          {error ?? "No active student record found."}
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {student.fullName}
          </h2>
          <p className="text-sm text-slate-600">{student.email}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {student.studentCode}
        </span>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Major</dt>
          <dd className="font-medium text-slate-900">{student.major}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Year Level</dt>
          <dd className="font-medium text-slate-900">Year {student.yearLevel}</dd>
        </div>
      </dl>
    </section>
  );
}
