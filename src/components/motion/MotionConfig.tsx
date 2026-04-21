"use client";

import { MotionConfig as MotionConfigPrimitive } from "motion/react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfigPrimitive reducedMotion="user">{children}</MotionConfigPrimitive>;
}
