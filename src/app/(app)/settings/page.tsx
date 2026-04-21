import { ProfileForm } from "@/features/settings/ProfileForm";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let fullName: string | null = null;
  if (user) {
    const { data } = await supabase.from("profiles").select("full_name").eq("id", user.id).single();
    fullName = (data as { full_name?: string } | null)?.full_name ?? null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-[var(--text)]">Profile</h2>
      <ProfileForm email={user?.email ?? ""} fullName={fullName} />
    </div>
  );
}
