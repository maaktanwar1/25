import { redirect } from "next/navigation";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { SectorRotationClient } from "@/features/scanners/SectorRotationClient";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function SectorRotationPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const plan = await getUserPlan(user.id);

  return (
    <WidgetBoundary name="Sector Rotation">
      <SectorRotationClient plan={plan} />
    </WidgetBoundary>
  );
}
