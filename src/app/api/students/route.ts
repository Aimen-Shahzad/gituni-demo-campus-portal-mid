import { NextResponse } from "next/server";
// DEMO-VIOLATION V5: Route handler mixes zod validation and direct DB access with no service layer (MIXED_HANDLER)
import { z } from "zod";
// DEMO-VIOLATION V5: API route imports Prisma client directly instead of calling a StudentService
import { prisma } from "@/db/prisma";

const createStudentSchema = z.object({
  studentCode: z.string().min(4),
  fullName: z.string().min(2),
  email: z.string().email(),
  major: z.string().min(2),
  yearLevel: z.number().int().min(1).max(6).optional(),
});

export async function GET(): Promise<NextResponse> {
  // DEMO-VIOLATION V5: Direct Prisma query in route handler without a logic layer
  const students = await prisma.student.findMany({
    orderBy: { fullName: "asc" },
  });
  return NextResponse.json({ students });
}

export async function POST(request: Request): Promise<NextResponse> {
  const body: unknown = await request.json();
  const parsed = createStudentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid student payload", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // DEMO-VIOLATION V5: Direct Prisma write in route handler without a logic layer
  const student = await prisma.student.create({
    data: {
      studentCode: parsed.data.studentCode,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      major: parsed.data.major,
      yearLevel: parsed.data.yearLevel ?? 1,
    },
  });

  return NextResponse.json({ student }, { status: 201 });
}
