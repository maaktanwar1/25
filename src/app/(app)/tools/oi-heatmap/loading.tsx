import { Skeleton } from "@/components/ui/skeleton";

export default function ToolsLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-32" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(["t1", "t2", "t3", "t4"] as const).map((id) => (
          <Skeleton key={id} className="h-36 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
