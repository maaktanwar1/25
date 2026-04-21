import { Suspense } from "react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Spotlight } from "@/components/ui/spotlight";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh items-center justify-center bg-bg px-4 py-12">
      <Spotlight className="absolute inset-0">
        <DotPattern className="opacity-30" />
      </Spotlight>
      <div className="relative z-10 w-full max-w-md">
        <Suspense>{children}</Suspense>
      </div>
    </div>
  );
}
