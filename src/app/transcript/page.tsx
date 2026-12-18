import { StudentSummary } from "@/components/students/StudentSummary";
import { TranscriptButton } from "@/components/transcript/TranscriptButton";

export default function TranscriptPage() {
  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          Official Transcript
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Verify your student details and request an official academic
          transcript export.
        </p>
      </section>
      <StudentSummary />
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold text-slate-900">
          Transcript Export
        </h2>
        <p className="mt-1 mb-4 text-sm text-slate-600">
          Download a signed PDF summary of all completed coursework and grades.
        </p>
        <TranscriptButton />
      </section>
    </div>
  );
}
