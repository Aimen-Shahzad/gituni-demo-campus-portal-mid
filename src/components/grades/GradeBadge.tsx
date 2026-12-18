import type { LetterGrade } from "@/types/grade";

const COLOR_MAP: Record<LetterGrade, string> = {
  A: "bg-emerald-100 text-emerald-800",
  B: "bg-sky-100 text-sky-800",
  C: "bg-amber-100 text-amber-800",
  D: "bg-orange-100 text-orange-800",
  F: "bg-rose-100 text-rose-800",
};

export function gradeColor(letter: string): string {
  const normalized = letter.toUpperCase() as LetterGrade;
  return COLOR_MAP[normalized] ?? "bg-slate-100 text-slate-800";
}

interface GradeBadgeProps {
  letter: string;
}

export function GradeBadge({ letter }: GradeBadgeProps) {
  const colorClasses = gradeColor(letter);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${colorClasses}`}
    >
      {letter.toUpperCase()}
    </span>
  );
}
