import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsLoading() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 py-6">
      <Skeleton className="h-7 w-32" />
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="flex shrink-0 gap-1 md:w-48 md:flex-col">
          {(["n1", "n2", "n3", "n4", "n5"] as const).map((id) => (
            <Skeleton key={id} className="h-9 w-full rounded-lg" />
          ))}
        </div>
        <div className="min-w-0 flex-1 space-y-4">
          <Skeleton className="h-7 w-28" />
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
