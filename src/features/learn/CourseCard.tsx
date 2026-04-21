"use client";

import { ArrowRight, Lock } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { CourseData } from "@/types/learn";

interface CourseCardProps {
  course: CourseData;
  isLocked: boolean;
}

const planColors: Record<string, string> = {
  free: "bg-emerald-500/15 text-emerald-400",
  pro: "bg-[var(--accent)]/15 text-[var(--accent)]",
  premium: "bg-[var(--accent)]/20 text-[var(--accent)]",
};

export function CourseCard({ course, isLocked }: CourseCardProps) {
  const progress = course.lessonCount > 0 ? (course.completedCount / course.lessonCount) * 100 : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", bounce: 0.3, duration: 0.3 }}
      className="group relative"
    >
      {isLocked && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-xl bg-black/60 backdrop-blur-sm">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          >
            <Lock className="h-8 w-8 text-[var(--text-muted)]" />
          </motion.div>
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Unlock with{" "}
            <span className="capitalize text-[var(--accent)]">{course.requiredPlan}</span>
          </p>
          <Link
            href="/pricing"
            className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-black transition-opacity hover:opacity-90"
          >
            Upgrade
          </Link>
        </div>
      )}

      <div
        className={cn(
          "overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-1)] transition-shadow",
          isLocked && "grayscale",
          !isLocked && "hover:shadow-lg hover:shadow-black/20",
        )}
      >
        {/* Thumbnail */}
        <div
          className={cn(
            "relative flex h-32 items-center justify-center bg-gradient-to-br",
            course.gradient,
            "transition-all duration-300 group-hover:hue-rotate-[20deg]",
          )}
        >
          <span className="text-4xl font-black text-white/80">{course.initials}</span>
        </div>

        {/* Content */}
        <div className="space-y-3 p-4">
          {/* Badge + Title */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-[var(--text)]">{course.title}</h3>
            <span
              className={cn(
                "shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                planColors[course.requiredPlan],
                course.requiredPlan === "premium" && "animate-shimmer bg-[length:200%_100%]",
              )}
            >
              {course.requiredPlan}
            </span>
          </div>

          <p className="line-clamp-2 text-sm text-[var(--text-muted)]">{course.description}</p>

          {/* Progress */}
          {course.enrolled && !isLocked && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>
                  {course.completedCount} / {course.lessonCount} lessons
                </span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-3)]">
                <motion.div
                  className="h-full rounded-full bg-[var(--accent)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                  }}
                />
              </div>
            </div>
          )}

          {!isLocked && (
            <p className="text-xs text-[var(--text-subtle)]">{course.lessonCount} lessons</p>
          )}

          {/* CTA */}
          {!isLocked && (
            <Link
              href={`/learn/${course.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent)]/80"
            >
              {course.enrolled && course.completedCount > 0 ? "Continue" : "Start"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}
