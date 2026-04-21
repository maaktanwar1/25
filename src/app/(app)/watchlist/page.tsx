import { redirect } from "next/navigation";
import { WatchlistClient } from "@/features/watchlist/WatchlistClient";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function WatchlistPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const plan = await getUserPlan(user.id);

  return <WatchlistClient plan={plan} />;
}
