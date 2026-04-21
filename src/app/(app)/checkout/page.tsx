import { redirect } from "next/navigation";
import { CheckoutClient } from "@/features/payment/CheckoutClient";
import { createClient } from "@/lib/supabase/server";
import type { Plan } from "@/types/database";

interface PageProps {
  searchParams: Promise<{ plan?: string }>;
}

export default async function CheckoutPage({ searchParams }: PageProps) {
  const { plan } = await searchParams;

  if (!plan || (plan !== "pro" && plan !== "premium")) {
    redirect("/pricing");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <CheckoutClient plan={plan as Exclude<Plan, "free">} email={user.email ?? ""} />;
}
