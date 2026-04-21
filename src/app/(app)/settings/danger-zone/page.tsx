import { DangerZoneClient } from "@/features/settings/DangerZoneClient";
import { createClient } from "@/lib/supabase/server";

export default async function DangerZonePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-[var(--bear)]">Danger Zone</h2>
      <DangerZoneClient email={user?.email ?? ""} />
    </div>
  );
}
