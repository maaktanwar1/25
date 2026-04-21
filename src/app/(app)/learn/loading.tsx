import { Skeleton } from "@/components/ui/skeleton";

export default function LearnLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-32" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(["c1", "c2", "c3", "c4"] as const).map((id) => (
          <Skeleton key={id} className="h-56 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
