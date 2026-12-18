# Project 2 — CampusPortal (MID) · Student Portal

> **Grade: MID** — mostly clean architecture, but **6 layer/content violations**, **2 API data-flow problems**, **1 mixed-responsibility handler** and **1 dead file**. No cycles, no critical findings.
> Repo name: `gituni-demo-campus-portal-mid` · Shared rules: [00_COMMON_BLUEPRINT.md](../00_COMMON_BLUEPRINT.md)

---

## 1. Story

A university student portal. A **Student** browses **Courses**, **enrols**, and sees **Grades** and a **Transcript**. The team *started* with the same clean layered design as LibraryHub, but under deadline pressure people took shortcuts: a UI widget reads the repository directly, a service borrowed a colour helper from a UI component, one API route does validation + database work itself, and a button was wired to an API route that was never written.

**Message:** "Most of the structure is good, but each shortcut shows up as a red arrow. Small shortcuts add up."

---

## 2. Tech & eligibility
Same skeleton as LibraryHub (Prisma schema + zod in **one** route). **37 source files**, TypeScript 100 %. Policy: `serverComponentData: "forbid"`, `featureBoundaries: "infer"`.

---

## 3. Folder structure (DG-01)

```
campus-portal/
├─ package.json · tsconfig.json · next.config.ts · README.md
├─ prisma/schema.prisma                         (Student, Course, Enrollment, Grade)
└─ src/
   ├─ app/
   │  ├─ layout.tsx · page.tsx
   │  ├─ courses/page.tsx · grades/page.tsx · transcript/page.tsx
   │  └─ api/{students,courses,enrollments,grades}/route.ts
   ├─ components/
   │  ├─ layout/Navbar.tsx
   │  ├─ students/StudentSummary.tsx
   │  ├─ courses/{CourseList,CourseTable,EnrollButton}.tsx
   │  ├─ grades/{GradeTable,GradeForm,GradeBadge}.tsx
   │  └─ transcript/TranscriptButton.tsx
   ├─ hooks/{useStudent,useCourses,useGrades}.ts
   ├─ services/{CourseService,EnrollmentService,GradeService}.ts
   ├─ repositories/{BaseRepository,CourseRepository,EnrollmentRepository,GradeRepository,StudentRepository}.ts
   ├─ db/prisma.ts
   ├─ types/{student,course,grade}.ts
   ├─ utils/{formatGrade,legacyGpa,dateUtils}.ts
   └─ constants/gradeScale.ts
```
Folder structure is **good** (one folder per layer). The problems are inside the *dependencies*, not the folders.

---

## 4. File manifest

Markers: ⚠`Vn` = intentional violation / warning (see §10). Every ⚠ line in code gets a `// DEMO-VIOLATION Vn: …` comment.

| # | Path | Role | Layer | Zone | Internal imports | Pkg |
|---|------|------|-------|------|------------------|-----|
| 1 | `src/app/layout.tsx` | layout | presentation | S | `Navbar` | |
| 2 | `src/app/page.tsx` | page | presentation | S | `StudentSummary`, `CourseTable` | |
| 3 | `src/app/courses/page.tsx` | page | presentation | S | `CourseList`, `EnrollButton` | |
| 4 | `src/app/grades/page.tsx` | page | presentation | S | `GradeTable`, `GradeForm` | |
| 5 | `src/app/transcript/page.tsx` | page | presentation | S | `StudentSummary`, `TranscriptButton` | |
| 6 | `src/app/api/students/route.ts` `GET,POST` | route | api | S | `db/prisma` ⚠V5 (**no service**) | zod, next/server |
| 7 | `src/app/api/courses/route.ts` `GET` | route | api | S | `CourseService` | next/server |
| 8 | `src/app/api/enrollments/route.ts` `GET,POST` | route | api | S | `EnrollmentService` | next/server |
| 9 | `src/app/api/grades/route.ts` `GET,POST` | route | api | S | `GradeService` | next/server |
| 10 | `src/components/layout/Navbar.tsx` | component | presentation | S | — | next/link |
| 11 | `src/components/students/StudentSummary.tsx` | component | presentation | C | `hooks/useStudent` | |
| 12 | `src/components/courses/CourseList.tsx` | component | presentation | C | `hooks/useCourses` | |
| 13 | `src/components/courses/CourseTable.tsx` | component | presentation | C | `repositories/CourseRepository` ⚠**V1**, `types/course` *(type)* | |
| 14 | `src/components/courses/EnrollButton.tsx` | component | presentation | C | `app/api/enrollments/route` (`POST`) ⚠**V4** | |
| 15 | `src/components/grades/GradeTable.tsx` | component | presentation | C | `hooks/useGrades`, `GradeBadge`, `utils/formatGrade` | |
| 16 | `src/components/grades/GradeForm.tsx` | component | presentation | C | `types/grade` *(type)* — `fetch POST /api/grades` ✅ and `fetch DELETE /api/grades` ⚠**V7** | |
| 17 | `src/components/grades/GradeBadge.tsx` | component | presentation | S/C | `types/grade` *(type)* — exports `GradeBadge` **and** `gradeColor()` | |
| 18 | `src/components/transcript/TranscriptButton.tsx` | component | presentation | C | — `fetch("/api/transcripts/export")` ⚠**V6** | |
| 19 | `src/hooks/useStudent.ts` | hook | state | C | `types/student` *(type)* — `fetch GET /api/students` | react |
| 20 | `src/hooks/useCourses.ts` | hook | state | C | `types/course` *(type)* — `fetch GET /api/courses`, `GET /api/enrollments` | react |
| 21 | `src/hooks/useGrades.ts` | hook | state | C | `repositories/GradeRepository` ⚠**V2**, `types/grade` *(type)* — `fetch GET /api/grades` | react |
| 22 | `src/services/CourseService.ts` | service | logic | S | `CourseRepository`, `types/course` | |
| 23 | `src/services/EnrollmentService.ts` | service | logic | S | `EnrollmentRepository`, `CourseRepository`, `StudentRepository`, `utils/dateUtils`, `types/course` | |
| 24 | `src/services/GradeService.ts` | service | logic | S | `GradeRepository`, `constants/gradeScale`, `types/grade`, `components/grades/GradeBadge` (`gradeColor`) ⚠**V3** | |
| 25 | `src/repositories/BaseRepository.ts` | repository | data | S | — (abstract class, no internal imports) | |
| 26 | `src/repositories/CourseRepository.ts` | repository | data | S | `BaseRepository`, `db/prisma`, `types/course` | |
| 27 | `src/repositories/EnrollmentRepository.ts` | repository | data | S | `BaseRepository`, `db/prisma`, `types/course` | |
| 28 | `src/repositories/GradeRepository.ts` | repository | data | S | `BaseRepository`, `db/prisma`, `types/grade` | |
| 29 | `src/repositories/StudentRepository.ts` | repository | data | S | `BaseRepository`, `db/prisma`, `types/student` | |
| 30 | `src/db/prisma.ts` | db client | data | S | — | @prisma/client |
| 31 | `src/types/student.ts` | types | shared | S/C | — | |
| 32 | `src/types/course.ts` | types | shared | S/C | — | |
| 33 | `src/types/grade.ts` | types | shared | S/C | — | |
| 34 | `src/utils/formatGrade.ts` | util | shared | S/C | `services/GradeService` ⚠**V8** | |
| 35 | `src/utils/legacyGpa.ts` | util | shared | — | `types/grade` *(type)* — **imported by nobody** ⚠**V9** | |
| 36 | `src/utils/dateUtils.ts` | util | shared | S | — | |
| 37 | `src/constants/gradeScale.ts` | util | shared | S | — | |

*(#25: `BaseRepository` is the abstract class `BaseRepository<T>` with abstract `findAll/findById/create/update` and no DB calls.)*

**Layer totals (expected):** presentation 14 · state 3 · api 4 · logic 3 · data 6 · shared 7 = **37**.

---

## 5. System architecture diagram

```mermaid
flowchart LR
  U([Student browser]) --> P[Pages & Components]
  P --> H[Hooks]
  H -- "fetch /api/*" --> A[API routes]
  A --> S[Services]
  S --> R[Repositories]
  R --> D[(Prisma / SQLite)]
  P -. "V1 shortcut" .-> R
  H -. "V2 shortcut" .-> R
  S -. "V3 borrows UI helper" .-> P
  P -. "V4 imports route module" .-> A
  A -. "V5 API route talks to DB itself" .-> D
```

## 6. Layered architecture diagram (DG-09) — dashed = violation

```mermaid
flowchart TB
  subgraph PRES[PRESENTATION · 14]
    CT["CourseTable (client)"]
    EB["EnrollButton (client)"]
    GB["GradeBadge"]
    OTH["other pages/components"]
  end
  subgraph STATE[STATE · 3]
    UG["useGrades"]
    UH["useStudent / useCourses"]
  end
  subgraph API[API · 4]
    RS["api/students (mixed)"]
    RO["courses / enrollments / grades routes"]
  end
  subgraph LOGIC[LOGIC · 3]
    GS["GradeService"]
    OS["Course / Enrollment services"]
  end
  subgraph DATA[DATA · 6]
    GR["GradeRepository"]
    CR["CourseRepository"]
    PR["prisma.ts"]
  end
  subgraph SHARED[SHARED · 7]
    FG["formatGrade"]
    LG["legacyGpa (dead)"]
    TY["types / constants / dateUtils"]
  end
  OTH --> UH --> RO --> OS --> CR --> PR
  RO --> GS --> GR --> PR
  CT -. "V1 PRES_TO_DATA high" .-> CR
  UG -. "V2 SKIP_TO_DATA medium" .-> GR
  GS -. "V3 LOGIC_TO_PRES high" .-> GB
  EB -. "V4 IMPORT_API_MODULE medium" .-> RO
  RS -. "V5 MIXED_HANDLER medium (estimated)" .-> PR
  FG -. "V8 SHARED_UP low" .-> GS
```

---

## 7. API & data flow (DG-12)

| Route | Methods exported | Callers | Result |
|---|---|---|---|
| `/api/students` | GET, POST | `useStudent` (GET) | ✅ resolved — but the handler is **mixed** (V5) |
| `/api/courses` | GET | `useCourses` | ✅ |
| `/api/enrollments` | GET, POST | `useCourses` (GET); `EnrollButton` **imports the module** instead of fetching (V4) | ✅ GET / ⚠ POST bypass |
| `/api/grades` | GET, POST | `useGrades` (GET), `GradeForm` (POST ✅, **DELETE ❌ V7**) | ✅ + ⚠ method mismatch |
| `/api/transcripts/export` | *(does not exist)* | `TranscriptButton` | ❌ **Unresolved** (V6) |

**Healthy flows (should appear complete in DG-12):**
`CourseList → useCourses → /api/courses → CourseService → CourseRepository → db:Course`
`GradeTable → useGrades → /api/grades → GradeService → GradeRepository → db:Grade`
`StudentSummary → useStudent → /api/students → (db:Student directly — chain breaks: no logic layer)`

**Broken flows (what to point at):**
1. `CourseTable → CourseRepository` — UI talks to the data layer, never touches API/service. *(V1)*
2. `EnrollButton → enrollments/route.ts` — UI imports the API module, no network call. *(V4)*
3. `/api/students` — API → DB with **no logic layer** in between; GitUni flags `MIXED_HANDLER`. *(V5)*
4. `TranscriptButton → /api/transcripts/export` — nothing answers. Listed in the **Unresolved** table. *(V6)*
5. `GradeForm DELETE /api/grades` — URL matches but the route has no `DELETE`. Warning badge. *(V7)*

```mermaid
sequenceDiagram
  participant G as GradeForm
  participant API as /api/grades route.ts
  participant S as GradeService
  participant R as GradeRepository
  G->>API: POST (ok)
  API->>S: recordGrade
  S->>R: create (prisma.grade.create)
  G--xAPI: DELETE (route has no DELETE → V7 warning)
```

---

## 8. Class diagram (DG-06) and ER (DG-08)

```mermaid
classDiagram
  class BaseRepository~T~ { <<abstract>> +findAll() +findById(id) +create(data) +update(id,data) }
  class CourseRepository { +findOpen() }
  class EnrollmentRepository { +findByStudent(id) }
  class GradeRepository { +findByStudent(id) }
  class StudentRepository { +findById(id) }
  class CourseService { +list() }
  class EnrollmentService { +enroll(studentId, courseId) }
  class GradeService { +record() +describe() }
  BaseRepository <|-- CourseRepository
  BaseRepository <|-- EnrollmentRepository
  BaseRepository <|-- GradeRepository
  BaseRepository <|-- StudentRepository
  CourseService --> CourseRepository
  EnrollmentService --> EnrollmentRepository
  EnrollmentService --> CourseRepository
  EnrollmentService --> StudentRepository
  GradeService --> GradeRepository
```
GitUni DG-06 draws the `BaseRepository` inheritance group (5 classes ✅). No interface here (smaller design than LibraryHub — a talking point: "less abstraction").
**ER:** `Student 1—N Enrollment N—1 Course`, `Student 1—N Grade N—1 Course`.

---

## 9. Entry-point ("root") check

| Entry | Expected | Actual | Status |
|---|---|---|---|
| `layout.tsx` | Navbar only | Navbar | ✅ |
| `page.tsx` (home) | components | `StudentSummary`, `CourseTable` — *CourseTable itself is the V1 offender (indirect)* | ⚠ indirect |
| `api/students/route.ts` | service | direct DB + zod | ❌ V5 (**root violation**) |
| other routes | service | service | ✅ |
| Folder root | balanced | no folder > 25 % | ✅ |

---

## 10. Violation catalogue

| ID | Where (source → target) | GitUni type | Severity | Why it is wrong (say this) | How to fix |
|---|---|---|---|---|---|
| **V1** | `CourseTable.tsx` → `CourseRepository.ts` | `PRES_TO_DATA` | **high** | UI reads the data layer directly; skips API/service rules | use `useCourses` hook |
| **V2** | `useGrades.ts` → `GradeRepository.ts` | `SKIP_TO_DATA` | medium | A hook should fetch via the API, not import a repository | remove the import |
| **V3** | `GradeService.ts` → `GradeBadge.tsx` | `LOGIC_TO_PRES` | **high** | Business logic depends on a UI component just to reuse `gradeColor()` | move `gradeColor` to `utils/` |
| **V4** | `EnrollButton.tsx` → `app/api/enrollments/route.ts` | `IMPORT_API_MODULE` | medium | UI imports a route handler as if it were a library | `fetch("/api/enrollments")` |
| **V5** | `api/students/route.ts` (zod + prisma, no service) | `MIXED_HANDLER` *(estimated)* | medium | One file validates, queries the DB, and holds the logic | add `StudentService` |
| **V8** | `utils/formatGrade.ts` → `GradeService.ts` | `SHARED_UP` | low | A "shared" helper depends on business logic | pass data in as parameters |
| **V6** | `TranscriptButton.tsx` → `/api/transcripts/export` | *API Unresolved* (`api_call_unmatched`) | info | Frontend calls an endpoint that does not exist | implement route or remove button |
| **V7** | `GradeForm.tsx` DELETE `/api/grades` | *method mismatch warning* | warning | Route exports only GET, POST | add `DELETE` or hide button |
| **V9** | `utils/legacyGpa.ts` | `AR-DEAD-FILE` | low | Nobody imports it | delete it |

### Generation recipes for each
* **V1:** in `CourseTable` (`"use client"`): `import { courseRepository } from "@/repositories/CourseRepository";` then call `courseRepository.findAll()` inside `useEffect`.
* **V2:** in `useGrades`: `import { gradeRepository } from "@/repositories/GradeRepository";` use it once to "warm a cache" (`void gradeRepository`).
* **V3:** `GradeService` imports `{ gradeColor }` from `@/components/grades/GradeBadge` (runtime import) and uses it in `describe()`.
* **V4:** `EnrollButton`: `import { POST } from "@/app/api/enrollments/route";` and call `POST(new Request(...))` on click. **Do not** also `fetch` that URL.
* **V5:** `api/students/route.ts`: imports `zod`, `prisma` from `@/db/prisma`; `prisma.student.findMany()` and `prisma.student.create()`; **imports no service**; keep cyclomatic < 10 (the "no logic edge" branch triggers it).
* **V6:** `fetch("/api/transcripts/export")` — **no** such route file.
* **V7:** `fetch("/api/grades", { method: "DELETE" })` — route exports only `GET` and `POST`.
* **V8:** `formatGrade.ts` imports `{ gradeService }` and uses it (`gradeService.describe`). `GradeBadge` and `GradeService` must **not** import `formatGrade` (keeps the graph acyclic).
* **V9:** `legacyGpa.ts` exports `calculateLegacyGpa()`; nobody imports the file.

---

## 11. Expected GitUni results

| Metric | Expected |
|---|---|
| Source files | 37 |
| Layer/content violations total | **6** → critical 0 · **high 2** (V1, V3) · **medium 3** (V2, V4, V5) · **low 1** (V8) |
| Weighted score | 5+5+2+2+2+1 = **17** |
| Estimated findings | V1–V4, V8 are `Review:` style (client/zone heuristics); V5 estimated for sure |
| Cycles | **0** |
| Dead files | **1** (`legacyGpa.ts`) |
| God modules | 0 |
| API: resolved / unresolved | 4 routes resolved / **1 unresolved** (`/api/transcripts/export`) |
| Method mismatches | **1** (`DELETE /api/grades`) |
| CLIENT_DB / BAAS / SERVER_ONLY | 0 / 0 / 0 |
| DG-06 | available (5 related classes) |
| Indicative quality band | **B / C** |

## 12. Build constraints
* 37 files exactly; every violation line carries `// DEMO-VIOLATION Vn`.
* No `any`. No cycles — double-check V3/V8 chain: `formatGrade → GradeService → GradeBadge` only.
* Repositories export class + singleton; services export class + singleton.
* All files stay within the MID budget (≤ 150 LOC).
