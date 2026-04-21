import { expect, test } from "@playwright/test";

test.describe("Landing page", () => {
	test("loads the home page", async ({ page }) => {
		await page.goto("/");
		await expect(page).toHaveTitle(/Money Saarthi/);
	});
});

test.describe("Auth flow", () => {
	test("signup page renders", async ({ page }) => {
		await page.goto("/signup");
		await expect(page.getByRole("heading", { name: /sign up|create account/i })).toBeVisible();
	});

	test("login page renders", async ({ page }) => {
		await page.goto("/login");
		await expect(page.getByRole("heading", { name: /log in|sign in/i })).toBeVisible();
	});

	test("login page has email and password fields", async ({ page }) => {
		await page.goto("/login");
		await expect(page.getByLabel(/email/i)).toBeVisible();
		await expect(page.getByLabel(/password/i)).toBeVisible();
	});
});

test.describe("Dashboard (auth-gated)", () => {
	test("redirects to login when not authenticated", async ({ page }) => {
		await page.goto("/dashboard");
		// Should redirect to /login since there's no auth session
		await page.waitForURL(/\/login/);
		expect(page.url()).toContain("/login");
	});
});

test.describe("Settings (auth-gated)", () => {
	test("redirects to login when not authenticated", async ({ page }) => {
		await page.goto("/settings");
		await page.waitForURL(/\/login/);
		expect(page.url()).toContain("/login");
	});
});

test.describe("Checkout (auth-gated)", () => {
	test("redirects when no plan specified", async ({ page }) => {
		await page.goto("/checkout");
		// Should redirect to /pricing or /login
		await page.waitForURL(/\/(pricing|login)/);
	});
});

test.describe("404 page", () => {
	test("shows not found for invalid routes", async ({ page }) => {
		await page.goto("/this-page-does-not-exist");
		await expect(page.getByText("404")).toBeVisible();
		await expect(page.getByText(/page not found/i)).toBeVisible();
	});
});
