"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CardHoverEffectProps {
  items: {
    title: string;
    description: string;
    link?: string;
    icon?: ReactNode;
  }[];
  className?: string;
}

export function CardHoverEffect({ items, className }: CardHoverEffectProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={cn("grid grid-cols-1 py-4 md:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((item, idx) => (
        // biome-ignore lint/a11y/noStaticElementInteractions: decorative hover effect, not interactive
        <div
          key={item.title}
          role="presentation"
          className="group relative block h-full w-full p-2"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 block h-full w-full rounded-xl bg-accent-soft"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.15 } }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <div className="relative z-10 flex h-full flex-col rounded-xl border border-border-default bg-surface-1 p-4 transition-colors group-hover:border-border-strong">
            {item.icon && <div className="mb-3">{item.icon}</div>}
            <h4 className="font-medium text-text">{item.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
