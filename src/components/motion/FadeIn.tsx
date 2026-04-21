"use client";

import { motion } from "motion/react";
import { fadeIn } from "@/lib/motion/variants";

export function FadeIn({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={fadeIn} initial="hidden" animate="visible" className={className}>
      {children}
    </motion.div>
  );
}
