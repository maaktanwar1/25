"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 right-0 left-0 z-50 h-16 transition-all duration-300",
        scrolled
          ? "border-b border-border-default bg-surface-1/80 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Left: Logo + Beta */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1">
            <span className="text-lg font-medium text-text-muted">Money</span>
            <span className="text-lg font-medium text-accent-gold">Saarthi</span>
          </Link>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent-gold">
            β BETA
          </span>
        </div>

        {/* Center nav links */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-text-muted transition-colors hover:text-text">
            Features
          </a>
          <a href="#pricing" className="text-sm text-text-muted transition-colors hover:text-text">
            Pricing
          </a>
          <a href="/blog" className="text-sm text-text-muted transition-colors hover:text-text">
            Blog
          </a>
        </div>

        {/* Right: Auth buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "ghost" }), "hidden sm:inline-flex")}
          >
            Log in
          </Link>
          <ShimmerButton href="/signup" className="h-8 px-3 text-sm">
            Get Started
          </ShimmerButton>
        </div>
      </div>
    </motion.nav>
  );
}
