"use client";

import { useEffect, useState } from "react";
// DEMO-VIOLATION V1: Presentation component imports data-layer repository directly (PRES_TO_DATA)
import { courseRepository } from "@/repositories/CourseRepository";
import type { Course } from "@/types/course";

export function CourseTable() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    async function loadCourses(): Promise<void> {
      try {
        // DEMO-VIOLATION V1: Direct repository query from a client UI component
        const rows = await courseRepository.findAll();
        if (active) {
          setCourses(rows);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadCourses();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading courses...</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">Code</th>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Credits</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {courses.map((course) => (
            <tr key={course.id}>
              <td className="px-4 py-3 font-medium text-slate-900">
                {course.code}
              </td>
              <td className="px-4 py-3 text-slate-700">{course.title}</td>
              <td className="px-4 py-3 text-slate-600">{course.department}</td>
              <td className="px-4 py-3 text-slate-600">{course.credits}</td>
              <td className="px-4 py-3 text-slate-600">
                {course.isOpen ? "Open" : "Closed"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
