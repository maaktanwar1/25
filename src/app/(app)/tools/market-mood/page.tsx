import { redirect } from "next/navigation";
import { MarketMoodClient } from "@/features/market-mood/MarketMoodClient";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function MarketMoodPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const plan = await getUserPlan(user.id);

  return <MarketMoodClient plan={plan} />;
}
