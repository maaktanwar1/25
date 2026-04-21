"use client";

import { motion } from "motion/react";
import { stagger } from "@/lib/motion/variants";

export function StaggerChildren({
  children,
  className,
  fast = false,
}: {
  children: React.ReactNode;
  className?: string;
  fast?: boolean;
}) {
  return (
    <motion.div
      variants={fast ? { hidden: {}, visible: { transition: { staggerChildren: 0.04 } } } : stagger}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {children}
    </motion.div>
  );
}
