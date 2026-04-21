import { NotificationsClient } from "@/features/settings/NotificationsClient";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function NotificationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const plan = user ? await getUserPlan(user.id) : "free";

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-[var(--text)]">Notifications</h2>
      <NotificationsClient plan={plan} />
    </div>
  );
}
