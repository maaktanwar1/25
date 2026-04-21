import { redirect } from "next/navigation";
import { OIHeatmapClient } from "@/features/oi-heatmap/OIHeatmapClient";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function OIHeatmapPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const plan = await getUserPlan(user.id);

  return <OIHeatmapClient plan={plan} />;
}
