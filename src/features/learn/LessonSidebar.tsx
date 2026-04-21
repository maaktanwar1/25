"use client";

import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LessonData } from "@/types/learn";

interface LessonSidebarProps {
  lessons: LessonData[];
  activeLessonSlug: string;
  onSelectLesson: (slug: string) => void;
}

export function LessonSidebar({ lessons, activeLessonSlug, onSelectLesson }: LessonSidebarProps) {
  return (
    <nav className="space-y-1">
      <h3 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
        Lessons
      </h3>
      {lessons.map((lesson) => {
        const isActive = lesson.slug === activeLessonSlug;
        return (
          <button
            key={lesson.slug}
            type="button"
            onClick={() => onSelectLesson(lesson.slug)}
            className={cn(
              "flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
              isActive
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]",
            )}
          >
            {/* Completion icon */}
            <span className="mt-0.5 shrink-0">
              {lesson.completed ? (
                <CheckCircle2 className="h-4 w-4 text-[var(--bull)]" />
              ) : (
                <Circle
                  className={cn(
                    "h-4 w-4",
                    isActive ? "text-[var(--accent)]" : "text-[var(--text-subtle)]",
                  )}
                />
              )}
            </span>

            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "truncate font-medium",
                  isActive && "text-[var(--accent)]",
                  lesson.completed && !isActive && "text-[var(--text-muted)]",
                )}
              >
                {lesson.order}. {lesson.title}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--text-subtle)]">
                <Clock className="h-3 w-3" />
                {lesson.durationMinutes} min
              </p>
            </div>
          </button>
        );
      })}
    </nav>
  );
}
