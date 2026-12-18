"use client";

import { useCourses } from "@/hooks/useCourses";

export function CourseList() {
  const { courses, enrollments, loading, error } = useCourses();

  if (loading) {
    return <p className="text-sm text-slate-500">Loading course catalog...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  const enrolledCourseIds = new Set(
    enrollments.map((enrollment) => enrollment.courseId)
  );

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {courses.map((course) => {
        const isEnrolled = enrolledCourseIds.has(course.id);
        return (
          <article
            key={course.id}
            className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                {course.code}
              </span>
              <span className="text-xs text-slate-500">
                {course.credits} credits
              </span>
            </div>
            <h3 className="mt-1 text-base font-semibold text-slate-900">
              {course.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{course.department}</p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Capacity: {course.capacity}
              </span>
              <span
                className={
                  isEnrolled
                    ? "font-medium text-emerald-700"
                    : "text-slate-500"
                }
              >
                {isEnrolled ? "Enrolled" : course.isOpen ? "Open" : "Closed"}
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
