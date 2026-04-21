"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to monitoring service in production
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl font-bold text-[var(--bear)]">Oops</p>
      <h1 className="mt-4 text-xl font-bold text-[var(--text)]">Something went wrong</h1>
      <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
        An unexpected error occurred. Our team has been notified. Please try again.
      </p>
      <div className="mt-6 flex gap-3">
        <Button variant="gold" onClick={reset}>
          Try Again
        </Button>
        <Button variant="outline" onClick={() => (window.location.href = "/dashboard")}>
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
}
