import { Skeleton } from "@/components/ui/skeleton";

export default function WatchlistLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-36" />
        <Skeleton className="h-9 w-32" />
      </div>
      <Skeleton className="h-10 w-full max-w-sm" />
      <div className="space-y-2">
        {(["w1", "w2", "w3", "w4", "w5"] as const).map((id) => (
          <Skeleton key={id} className="h-16 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
