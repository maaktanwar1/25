// Create profiles table and set admin to premium
const SUPABASE_URL = "https://fuoxwegnnntnvdzbiffa.supabase.co";
const SERVICE_ROLE_KEY =
	"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1b3h3ZWdubm50bnZkemJpZmZhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NjU0NTM5NiwiZXhwIjoyMDkyMTIxMzk2fQ.XLAkc757YKReG1Y2XdMGjYd4z8ojJLuoJuGkwK6Z45g";

const ADMIN_ID = "1560a167-1229-484c-bdf8-e664ffe1da59";

async function setup() {
	// Step 1: Create profiles table via SQL
	const sqlRes = await fetch(`${SUPABASE_URL}/rest/v1/`, {
		method: "GET",
		headers: {
			Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
			apikey: SERVICE_ROLE_KEY,
		},
	});
	console.log("REST API status:", sqlRes.status);

	// Step 2: Try creating profiles table via Supabase Management API (SQL editor)
	// Since we can't run DDL via REST, let's use the query endpoint
	const createTableSQL = `
    CREATE TABLE IF NOT EXISTS public.profiles (
      id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
      full_name TEXT,
      plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'premium')),
      avatar_url TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
    CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
    CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
    CREATE POLICY "Service role full access" ON public.profiles FOR ALL USING (true);
  `;

	// Try via pg-meta SQL endpoint
	const pgRes = await fetch(`${SUPABASE_URL}/pg/query`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
			apikey: SERVICE_ROLE_KEY,
		},
		body: JSON.stringify({ query: createTableSQL }),
	});
	console.log("SQL endpoint status:", pgRes.status);
	if (pgRes.ok) {
		const data = await pgRes.json();
		console.log("SQL result:", JSON.stringify(data).slice(0, 200));
	} else {
		const errText = await pgRes.text();
		console.log("SQL endpoint response:", errText.slice(0, 300));
	}

	// Step 3: Try inserting profile via REST API (works if table exists)
	const insertRes = await fetch(`${SUPABASE_URL}/rest/v1/profiles`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
			apikey: SERVICE_ROLE_KEY,
			Prefer: "return=representation",
		},
		body: JSON.stringify({
			id: ADMIN_ID,
			full_name: "Admin",
			plan: "premium",
		}),
	});

	if (insertRes.ok) {
		const data = await insertRes.json();
		console.log("Profile inserted:", JSON.stringify(data));
	} else {
		const err = await insertRes.text();
		console.log("Profile insert status:", insertRes.status, err.slice(0, 300));
	}

	// Step 4: Verify
	const checkRes = await fetch(
		`${SUPABASE_URL}/rest/v1/profiles?id=eq.${ADMIN_ID}&select=id,plan`,
		{
			headers: {
				Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
				apikey: SERVICE_ROLE_KEY,
			},
		},
	);
	const profiles = await checkRes.json();
	console.log("Admin profile check:", JSON.stringify(profiles));
}

setup();
