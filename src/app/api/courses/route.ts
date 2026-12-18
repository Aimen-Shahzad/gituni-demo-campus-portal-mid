import { NextResponse } from "next/server";
import { courseService } from "@/services/CourseService";

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const onlyOpen = searchParams.get("open") === "true";

  const courses = onlyOpen
    ? await courseService.listOpen()
    : await courseService.list();

  return NextResponse.json({ courses });
}
