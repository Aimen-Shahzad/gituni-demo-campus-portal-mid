import { NextResponse } from "next/server";
import { gradeService } from "@/services/GradeService";

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get("studentId");

  const grades = studentId
    ? await gradeService.listByStudent(studentId)
    : await gradeService.listAll();

  return NextResponse.json({ grades });
}

export async function POST(request: Request): Promise<NextResponse> {
  const payload = (await request.json()) as {
    studentId?: string;
    courseId?: string;
    score?: number;
    semester?: string;
  };

  if (
    !payload.studentId ||
    !payload.courseId ||
    typeof payload.score !== "number" ||
    !payload.semester
  ) {
    return NextResponse.json(
      { error: "studentId, courseId, score, and semester are required." },
      { status: 400 }
    );
  }

  try {
    const grade = await gradeService.record({
      studentId: payload.studentId,
      courseId: payload.courseId,
      score: payload.score,
      semester: payload.semester,
    });
    return NextResponse.json({ grade }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to record grade.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
