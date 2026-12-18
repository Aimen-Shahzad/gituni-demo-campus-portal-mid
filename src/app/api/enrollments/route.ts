import { NextResponse } from "next/server";
import { enrollmentService } from "@/services/EnrollmentService";

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get("studentId");

  const enrollments = studentId
    ? await enrollmentService.listByStudent(studentId)
    : await enrollmentService.listAll();

  return NextResponse.json({ enrollments });
}

export async function POST(request: Request): Promise<NextResponse> {
  const payload = (await request.json()) as {
    studentId?: string;
    courseId?: string;
  };

  if (!payload.studentId || !payload.courseId) {
    return NextResponse.json(
      { error: "Both studentId and courseId are required." },
      { status: 400 }
    );
  }

  try {
    const enrollment = await enrollmentService.enroll(
      payload.studentId,
      payload.courseId
    );
    return NextResponse.json({ enrollment }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Enrollment failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
