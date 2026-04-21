"use client";

import type { Variants } from "motion/react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { fadeInUp } from "@/lib/motion/variants";

export function InView({
  children,
  className,
  variants,
  margin = "-80px",
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  margin?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: margin as `${number}px` });

  return (
    <motion.div
      ref={ref}
      variants={variants ?? fadeInUp}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}
