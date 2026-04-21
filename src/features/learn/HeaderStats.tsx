"use client";

import { BookOpen, GraduationCap, Library, Shield } from "lucide-react";
import { motion } from "motion/react";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp, staggerFast } from "@/lib/motion/variants";
import type { CourseStats } from "@/types/learn";

const STAT_KEYS = ["courses", "lessons", "available", "plan"] as const;

interface HeaderStatsProps {
  stats: CourseStats;
  isLoading: boolean;
}

export function HeaderStats({ stats, isLoading }: HeaderStatsProps) {
  const items = [
    {
      key: STAT_KEYS[0],
      label: "Courses Available",
      value: stats.totalCourses,
      icon: Library,
      isNumber: true,
    },
    {
      key: STAT_KEYS[1],
      label: "Total Lessons",
      value: stats.totalLessons,
      icon: BookOpen,
      isNumber: true,
    },
    {
      key: STAT_KEYS[2],
      label: "Available to You",
      value: stats.availableToYou,
      suffix: ` / ${stats.totalCourses}`,
      icon: GraduationCap,
      isNumber: true,
    },
    {
      key: STAT_KEYS[3],
      label: "Your Plan",
      planValue: stats.plan,
      icon: Shield,
      isNumber: false,
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerFast}
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {items.map((item) => (
        <motion.div key={item.key} variants={fadeInUp}>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
                <item.icon className="h-5 w-5 text-[var(--accent)]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[var(--text-muted)]">{item.label}</p>
                {isLoading ? (
                  <div className="mt-1 h-5 w-12 animate-pulse rounded bg-[var(--surface-3)]" />
                ) : item.isNumber ? (
                  <p className="text-lg font-bold text-[var(--text)]">
                    <AnimatedNumber value={item.value as number} decimals={0} />
                    {item.suffix && (
                      <span className="text-sm text-[var(--text-muted)]">{item.suffix}</span>
                    )}
                  </p>
                ) : (
                  <p className="text-lg font-bold capitalize text-[var(--accent)]">
                    {item.planValue}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
