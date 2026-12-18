import { GradeTable } from "@/components/grades/GradeTable";
import { GradeForm } from "@/components/grades/GradeForm";

export default function GradesPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold text-slate-900">Academic Grades</h1>
        <p className="mt-1 text-sm text-slate-600">
          Inspect recorded grades and submit grade updates for active courses.
        </p>
      </section>
      <GradeTable />
      <GradeForm />
    </div>
  );
}
