import { redirect } from "next/navigation";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { MarginCalculatorClient } from "@/features/margin-calc/MarginCalculatorClient";
import { createClient } from "@/lib/supabase/server";

export default async function MarginCalculatorPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <WidgetBoundary name="Margin Calculator">
      <MarginCalculatorClient />
    </WidgetBoundary>
  );
}
