"use client";

import { useGrades } from "@/hooks/useGrades";
import { GradeBadge } from "@/components/grades/GradeBadge";
import { formatGradeLabel } from "@/utils/formatGrade";

export function GradeTable() {
  const { grades, loading, error } = useGrades();

  if (loading) {
    return <p className="text-sm text-slate-500">Loading grade history...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">Course</th>
            <th className="px-4 py-3">Semester</th>
            <th className="px-4 py-3">Badge</th>
            <th className="px-4 py-3">Summary</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {grades.map((grade) => (
            <tr key={grade.id}>
              <td className="px-4 py-3 font-medium text-slate-900">
                {grade.courseId}
              </td>
              <td className="px-4 py-3 text-slate-600">{grade.semester}</td>
              <td className="px-4 py-3">
                <GradeBadge letter={grade.letter} />
              </td>
              <td className="px-4 py-3 text-slate-700">
                {formatGradeLabel(grade.letter, grade.score)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
