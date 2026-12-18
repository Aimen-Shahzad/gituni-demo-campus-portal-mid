# CampusPortal (MID) — GitUni Demo Project

A Next.js + TypeScript university student portal demo repository designed for architectural analysis with GitUni.

## About This Demo

- **Domain:** Student portal (Students, Courses, Enrollments, Grades, Transcripts)
- **Architectural Grade:** **MID** — mostly clean layered structure with intentional shortcuts
- **Specification:** See [PROJECT_SPEC.md](./PROJECT_SPEC.md)

> **Note:** This repository is an intentional demo. Every architectural violation or warning is explicitly marked in the source code with a `// DEMO-VIOLATION Vn: ...` comment.

## Intentional Violations Summary

- **V1 (`PRES_TO_DATA`):** `CourseTable.tsx` imports `CourseRepository` directly.
- **V2 (`SKIP_TO_DATA`):** `useGrades.ts` imports `GradeRepository` directly.
- **V3 (`LOGIC_TO_PRES`):** `GradeService.ts` imports `gradeColor` from `GradeBadge.tsx`.
- **V4 (`IMPORT_API_MODULE`):** `EnrollButton.tsx` imports `POST` from `app/api/enrollments/route.ts`.
- **V5 (`MIXED_HANDLER`):** `app/api/students/route.ts` mixes `zod` validation and direct `prisma` queries without a service.
- **V6 (API Unresolved):** `TranscriptButton.tsx` fetches `/api/transcripts/export`, which does not exist.
- **V7 (Method Mismatch):** `GradeForm.tsx` sends `DELETE /api/grades`, but the route only exports `GET` and `POST`.
- **V8 (`SHARED_UP`):** `utils/formatGrade.ts` imports `GradeService`.
- **V9 (`AR-DEAD-FILE`):** `utils/legacyGpa.ts` is unused by any module.
