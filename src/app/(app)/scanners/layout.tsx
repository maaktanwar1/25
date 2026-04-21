import { redirect } from "next/navigation";
import { ScannerTabs } from "@/features/scanners/ScannerTabs";
import { getUserPlan } from "@/lib/supabase/get-plan";
import { createClient } from "@/lib/supabase/server";

export default async function ScannersLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const plan = await getUserPlan(user.id);

  return (
    <div className="space-y-6">
      <ScannerTabs plan={plan} />
      {children}
    </div>
  );
}
