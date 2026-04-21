import { redirect } from "next/navigation";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { SwingSignalsClient } from "@/features/scanners/SwingSignalsClient";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function SwingSignalsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const plan = await getUserPlan(user.id);

  return (
    <WidgetBoundary name="Swing Signals">
      <SwingSignalsClient plan={plan} />
    </WidgetBoundary>
  );
}
