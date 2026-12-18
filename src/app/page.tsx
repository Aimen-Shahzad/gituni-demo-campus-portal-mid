import { StudentSummary } from "@/components/students/StudentSummary";
import { CourseTable } from "@/components/courses/CourseTable";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold text-slate-900">Student Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">
          Review your academic profile and current term course offerings.
        </p>
      </section>
      <StudentSummary />
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Course Directory
        </h2>
        <CourseTable />
      </section>
    </div>
  );
}
