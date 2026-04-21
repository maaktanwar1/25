import { redirect } from "next/navigation";
import { StrategyRecommenderClient } from "@/features/strategy/StrategyRecommenderClient";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function StrategyRecommenderPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const plan = await getUserPlan(user.id);

  return <StrategyRecommenderClient isPremium={plan === "premium"} />;
}
