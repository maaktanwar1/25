"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);
  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center bg-[#0A0A0B] text-[#F5F5F7]">
        <div className="flex flex-col items-center gap-4 px-4 text-center">
          <p className="text-5xl font-bold text-[#FF3B30]">Fatal Error</p>
          <h1 className="text-xl font-bold">Something went critically wrong</h1>
          <p className="max-w-md text-sm text-[#8E8E93]">
            The application encountered an unrecoverable error. Please refresh the page.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-2 rounded-lg bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#C9A432]"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
