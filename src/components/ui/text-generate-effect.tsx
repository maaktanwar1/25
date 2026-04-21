"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  delay?: number;
  staggerMs?: number;
}

export function TextGenerateEffect({
  words,
  className,
  delay = 0,
  staggerMs = 40,
}: TextGenerateEffectProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true });
  const wordArray = words.split(" ");
  const staggerSec = staggerMs / 1000;

  return (
    <p ref={ref} className={cn("text-body text-text-muted", className)}>
      {wordArray.map((word, idx) => (
        <motion.span
          // biome-ignore lint/suspicious/noArrayIndexKey: static word array never reorders
          key={idx}
          className="inline-block"
          initial={{ opacity: 0, filter: "blur(4px)" }}
          animate={
            isInView ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(4px)" }
          }
          transition={{ duration: 0.3, delay: delay + idx * staggerSec }}
        >
          {word}
          {idx < wordArray.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </p>
  );
}
