import { type NextRequest, NextResponse } from "next/server";
import { getCourseBySlug } from "@/lib/api/learn";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const result = await getCourseBySlug(slug);
  if (!result) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }
  return NextResponse.json(result);
}
