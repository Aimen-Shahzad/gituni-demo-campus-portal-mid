import { CourseList } from "@/components/courses/CourseList";
import { EnrollButton } from "@/components/courses/EnrollButton";

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Course Catalog</h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse available courses and enroll for the active semester.
          </p>
        </div>
        <EnrollButton studentId="stu-default" courseId="cs-101" />
      </div>
      <CourseList />
    </div>
  );
}
