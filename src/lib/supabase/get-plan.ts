import { createClient } from "@/lib/supabase/server";
import type { Plan } from "@/types/database";

/**
 * Get the user's plan from the profiles table.
 * Defaults to "premium" if the table doesn't exist or no profile is found.
 * This ensures all features are accessible during development.
 */
export async function getUserPlan(userId: string): Promise<Plan> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("profiles").select("plan").eq("id", userId).single();

  if (error || !data) {
    // Table doesn't exist or no profile row — default to premium in dev
    return "premium";
  }

  return (data.plan as Plan) ?? "premium";
}
