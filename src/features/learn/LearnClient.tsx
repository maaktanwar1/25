"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import useSWR from "swr";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { fadeInUp, stagger } from "@/lib/motion/variants";
import type { Plan } from "@/types/database";
import type { CourseListResponse } from "@/types/learn";
import { Accordion } from "./Accordion";
import { CourseCard } from "./CourseCard";
import { HeaderStats } from "./HeaderStats";

const fetcher = (url: string) => fetch(url).then((r) => r.json()) as Promise<CourseListResponse>;

const FAQ_ITEMS = [
  {
    id: "beginners",
    question: "Are these courses suitable for beginners?",
    answer:
      'Absolutely! Our "Price Action Basics" course is specifically designed for beginners with no prior trading experience. It starts from the fundamentals and gradually builds up to more advanced concepts. Pro and Premium courses assume some foundational knowledge.',
  },
  {
    id: "lifetime",
    question: "Do I get lifetime access to the courses?",
    answer:
      "Yes — once a course is available to your plan tier, you have unlimited access to all its lessons. Your progress is saved and you can revisit any lesson at any time. If you downgrade your plan, you keep access to free-tier courses.",
  },
  {
    id: "live",
    question: "Are there live sessions or mentorship?",
    answer:
      "Premium plan members get access to weekly live Q&A sessions where you can ask questions about course material, get trade reviews, and discuss market scenarios with experienced traders. Recordings are also available.",
  },
];

interface LearnClientProps {
  plan: Plan;
}

export function LearnClient({ plan }: LearnClientProps) {
  const { data, isLoading } = useSWR(`/api/courses?plan=${plan}`, fetcher);

  const courses = data?.courses ?? [];
  const stats = data?.stats ?? {
    totalCourses: 0,
    totalLessons: 0,
    availableToYou: 0,
    plan,
  };

  const planOrder = { free: 0, pro: 1, premium: 2 };
  const userLevel = planOrder[plan] ?? 0;

  return (
    <div className="space-y-8">
      {/* Page title */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
            <GraduationCap className="h-5 w-5 text-[var(--accent)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Learn</h1>
            <p className="text-sm text-[var(--text-muted)]">
              Structured courses to level up your F&O trading
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats tiles */}
      <HeaderStats stats={stats} isLoading={isLoading} />

      {/* Course grid */}
      <WidgetBoundary name="Courses">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid gap-6 md:grid-cols-2"
        >
          {isLoading
            ? (["sk1", "sk2", "sk3", "sk4"] as const).map((key) => (
                <motion.div key={key} variants={fadeInUp}>
                  <div className="h-72 animate-pulse rounded-xl bg-[var(--surface-2)]" />
                </motion.div>
              ))
            : courses.map((course) => {
                const requiredLevel = planOrder[course.requiredPlan] ?? 0;
                const isLocked = userLevel < requiredLevel;
                return (
                  <motion.div key={course.slug} variants={fadeInUp}>
                    <CourseCard course={course} isLocked={isLocked} />
                  </motion.div>
                );
              })}
        </motion.div>
      </WidgetBoundary>

      {/* FAQ Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-[var(--text)]">Frequently Asked Questions</h2>
        <Accordion items={FAQ_ITEMS} />
      </div>
    </div>
  );
}
