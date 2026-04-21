"use client";

import { AnimatePresence, motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion/easings";

interface LoginRevealOverlayProps {
  isRevealing: boolean;
  userName: string;
  onComplete: () => void;
}

export function LoginRevealOverlay({ isRevealing, userName, onComplete }: LoginRevealOverlayProps) {
  return (
    <AnimatePresence>
      {isRevealing && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.4 } }}
        >
          {/* Gold radial gradient wave */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="absolute left-1/2 top-1/2 aspect-square rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(212,175,55,0.25) 0%, rgba(212,175,55,0.08) 40%, rgba(10,10,11,0.95) 70%, #0A0A0B 100%)",
              }}
              initial={{ width: 0, x: "-50%", y: "-50%" }}
              animate={{
                width: "200vmax",
                x: "-50%",
                y: "-50%",
                transition: { duration: 0.6, ease: easeOutExpo },
              }}
              onAnimationComplete={() => {
                // Navigate after the wave completes
                onComplete();
              }}
            />
          </motion.div>

          {/* Welcome text flash */}
          <motion.div
            className="relative z-10 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.9, 1, 1, 1.02],
              transition: { duration: 0.8, times: [0, 0.2, 0.7, 1], delay: 0.2 },
            }}
          >
            <p className="text-h2 text-text">
              Welcome back, <span className="text-accent-gold">{userName}</span>{" "}
              <span className="text-accent-gold">✦</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
