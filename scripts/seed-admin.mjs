// One-time script to seed an admin user
// Run: node scripts/seed-admin.mjs

const SUPABASE_URL = "https://fuoxwegnnntnvdzbiffa.supabase.co";
const SERVICE_ROLE_KEY =
	"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1b3h3ZWdubm50bnZkemJpZmZhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NjU0NTM5NiwiZXhwIjoyMDkyMTIxMzk2fQ.XLAkc757YKReG1Y2XdMGjYd4z8ojJLuoJuGkwK6Z45g";

const ADMIN_EMAIL = "admin@moneysaarthi.in";
const ADMIN_PASSWORD = "Admin@123456";

async function seedAdmin() {
	// Create user via Supabase Auth Admin API
	const res = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
			apikey: SERVICE_ROLE_KEY,
		},
		body: JSON.stringify({
			email: ADMIN_EMAIL,
			password: ADMIN_PASSWORD,
			email_confirm: true,
			user_metadata: { full_name: "Admin" },
		}),
	});

	const data = await res.json();

	if (!res.ok) {
		console.error("Failed to create admin:", data);
		return;
	}

	console.log("Admin user created!");
	console.log("Email:", ADMIN_EMAIL);
	console.log("Password:", ADMIN_PASSWORD);
	console.log("User ID:", data.id);

	// Set plan to premium in profiles table
	const profileRes = await fetch(`${SUPABASE_URL}/rest/v1/profiles`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
			apikey: SERVICE_ROLE_KEY,
			Prefer: "return=minimal",
		},
		body: JSON.stringify({
			id: data.id,
			plan: "premium",
			full_name: "Admin",
		}),
	});

	if (profileRes.ok) {
		console.log("Profile set to premium plan.");
	} else {
		const err = await profileRes.text();
		console.log("Profile insert note:", err || "Table may not exist yet (OK for dev).");
	}
}

seedAdmin();
