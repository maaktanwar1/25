"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useCallback, useState } from "react";
import useSWR from "swr";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp } from "@/lib/motion/variants";
import type { Plan } from "@/types/database";
import type { CourseDetailResponse } from "@/types/learn";
import { LessonSidebar } from "./LessonSidebar";

const fetcher = (url: string) => fetch(url).then((r) => r.json()) as Promise<CourseDetailResponse>;

const contentFetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<{ content: string }>;

interface CourseDetailClientProps {
  slug: string;
  plan: Plan;
}

export function CourseDetailClient({ slug, plan }: CourseDetailClientProps) {
  const { data, isLoading, mutate } = useSWR(`/api/courses/${slug}`, fetcher);

  const [activeLessonSlug, setActiveLessonSlug] = useState<string | null>(null);

  const currentSlug = activeLessonSlug ?? data?.currentLesson?.slug ?? null;

  const { data: lessonContent } = useSWR(
    currentSlug ? `/api/courses/${slug}/${currentSlug}` : null,
    contentFetcher,
  );

  const course = data?.course;
  const lessons = course?.lessons ?? [];
  const currentIndex = lessons.findIndex((l) => l.slug === currentSlug);
  const currentLesson = currentIndex >= 0 ? lessons[currentIndex] : null;
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  const progress =
    course && course.lessonCount > 0 ? (course.completedCount / course.lessonCount) * 100 : 0;

  const handleMarkComplete = useCallback(async () => {
    if (!currentSlug) return;
    await fetch("/api/courses/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseSlug: slug, lessonSlug: currentSlug }),
    });
    mutate();
    // Auto-advance to next lesson
    if (nextLesson) {
      setActiveLessonSlug(nextLesson.slug);
    }
  }, [currentSlug, slug, mutate, nextLesson]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-[var(--surface-3)]" />
        <div className="h-2 w-full animate-pulse rounded bg-[var(--surface-3)]" />
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="h-96 animate-pulse rounded-xl bg-[var(--surface-2)]" />
          <div className="h-96 animate-pulse rounded-xl bg-[var(--surface-2)]" />
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="py-16 text-center">
        <p className="text-[var(--text-muted)]">Course not found.</p>
        <Link
          href="/learn"
          className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Courses
        </Link>
      </div>
    );
  }

  // Plan check
  const planOrder = { free: 0, pro: 1, premium: 2 };
  const userLevel = planOrder[plan] ?? 0;
  const requiredLevel = planOrder[course.requiredPlan] ?? 0;
  const isLocked = userLevel < requiredLevel;

  if (isLocked) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg font-semibold text-[var(--text)]">
          This course requires a{" "}
          <span className="capitalize text-[var(--accent)]">{course.requiredPlan}</span> plan
        </p>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Upgrade your plan to access {course.title}.
        </p>
        <Link
          href="/pricing"
          className="mt-6 inline-block rounded-md bg-[var(--accent)] px-6 py-2 text-sm font-medium text-black"
        >
          Upgrade
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back link + title */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <Link
          href="/learn"
          className="mb-3 inline-flex items-center gap-1 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Back to Courses
        </Link>
        <h1 className="text-2xl font-bold text-[var(--text)]">{course.title}</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{course.description}</p>
      </motion.div>

      {/* Sticky progress bar */}
      <div className="sticky top-0 z-20 -mx-1 bg-[var(--bg)]/80 px-1 py-2 backdrop-blur-md">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>
            {course.completedCount} / {course.lessonCount} completed
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--surface-3)]">
          <motion.div
            className="h-full rounded-full bg-[var(--accent)]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Layout: Sidebar + Content */}
      <WidgetBoundary name="Course Detail">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <div className="overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-3 lg:max-h-[600px]">
            <LessonSidebar
              lessons={lessons}
              activeLessonSlug={currentSlug ?? ""}
              onSelectLesson={setActiveLessonSlug}
            />
          </div>

          {/* Main content */}
          <Card>
            <CardContent className="p-6">
              {currentLesson ? (
                <motion.div
                  key={currentSlug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[var(--text-subtle)]">
                        Lesson {currentLesson.order} of {course.lessonCount}
                      </p>
                      <h2 className="mt-1 text-xl font-semibold text-[var(--text)]">
                        {currentLesson.title}
                      </h2>
                    </div>
                    {currentLesson.completed && (
                      <span className="flex items-center gap-1 rounded-full bg-[var(--bull)]/10 px-2.5 py-1 text-xs font-medium text-[var(--bull)]">
                        <CheckCircle2 className="h-3 w-3" />
                        Completed
                      </span>
                    )}
                  </div>

                  {/* Lesson content (rendered as paragraphs) */}
                  <div className="prose-invert prose-sm max-w-none space-y-4 text-[var(--text-muted)]">
                    {(lessonContent?.content ?? "Loading lesson content...")
                      .split("\n\n")
                      .map((paragraph) => {
                        const trimmed = paragraph.trim();
                        if (trimmed.startsWith("## ")) {
                          return (
                            <h3 key={trimmed} className="text-lg font-semibold text-[var(--text)]">
                              {trimmed.replace("## ", "")}
                            </h3>
                          );
                        }
                        if (trimmed.startsWith("- ") || trimmed.startsWith("1. ")) {
                          return (
                            <ul key={trimmed} className="list-inside list-disc space-y-1">
                              {trimmed.split("\n").map((line) => (
                                <li key={line}>
                                  {line.replace(/^[-\d]+\.\s*/, "").replace(/\*\*/g, "")}
                                </li>
                              ))}
                            </ul>
                          );
                        }
                        return <p key={trimmed}>{trimmed.replace(/\*\*/g, "")}</p>;
                      })}
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                    {prevLesson ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveLessonSlug(prevLesson.slug)}
                      >
                        <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                        Previous
                      </Button>
                    ) : (
                      <div />
                    )}

                    {!currentLesson.completed && (
                      <Button variant="gold" size="sm" onClick={handleMarkComplete}>
                        <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                        Mark Complete
                      </Button>
                    )}

                    {nextLesson ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveLessonSlug(nextLesson.slug)}
                      >
                        Next
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    ) : (
                      <div />
                    )}
                  </div>
                </motion.div>
              ) : (
                <p className="py-12 text-center text-[var(--text-muted)]">
                  Select a lesson to begin.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </WidgetBoundary>
    </div>
  );
}
