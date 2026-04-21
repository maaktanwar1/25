import { type NextRequest, NextResponse } from "next/server";
import { markLessonComplete } from "@/lib/api/learn";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    courseSlug?: string;
    lessonSlug?: string;
  };

  if (!body.courseSlug || !body.lessonSlug) {
    return NextResponse.json(
      { success: false, error: "Missing courseSlug or lessonSlug" },
      { status: 400 },
    );
  }

  const result = await markLessonComplete(body.courseSlug, body.lessonSlug);
  return NextResponse.json(result);
}
