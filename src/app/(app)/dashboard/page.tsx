import { redirect } from "next/navigation";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";
import { DashboardContent } from "./DashboardContent";

export default async function DashboardPage() {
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
    <DashboardContent
      email={user.email ?? ""}
      fullName={profile?.full_name ?? (user.user_metadata?.full_name as string | null) ?? null}
      plan={plan}
      userId={user.id}
    />
  );
}
