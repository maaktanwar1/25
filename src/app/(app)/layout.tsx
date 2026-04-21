import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data } = await supabase.from("profiles").select("full_name").eq("id", user.id).single();
  const profile = data as { full_name: string | null } | null;
  const plan = await getUserPlan(user.id);

  return (
    <AppShell email={user.email ?? ""} fullName={profile?.full_name ?? null} plan={plan}>
      {children}
    </AppShell>
  );
}
