import { type NextRequest, NextResponse } from "next/server";
import { getLessonContent } from "@/lib/api/learn";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string; lessonSlug: string }> },
) {
  const { lessonSlug } = await params;
  const content = getLessonContent(lessonSlug);
  return NextResponse.json({ content });
}
