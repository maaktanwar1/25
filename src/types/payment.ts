/** Types for Razorpay payment integration */

import type { Plan } from "./database";

export interface PlanConfig {
	id: Plan;
	name: string;
	basePrice: number;
	gst: number;
	totalPrice: number;
	period: "month";
	features: string[];
}

export const PLAN_CONFIGS: Record<Exclude<Plan, "free">, PlanConfig> = {
	pro: {
		id: "pro",
		name: "Pro",
		basePrice: 499,
		gst: 89.82,
		totalPrice: 588.82,
		period: "month",
		features: [
			"30 watchlist stocks",
			"500 AI tokens/day",
			"All scanners",
			"OI Heatmap",
			"Market Mood",
			"3 courses unlocked",
			"Priority support",
		],
	},
	premium: {
		id: "premium",
		name: "Premium",
		basePrice: 999,
		gst: 179.82,
		totalPrice: 1178.82,
		period: "month",
		features: [
			"Unlimited watchlist",
			"2000 AI tokens/day",
			"AI Strategy Recommender",
			"All courses unlocked",
			"API key access",
			"Weekly live Q&A",
			"SMS alerts",
			"White-glove support",
		],
	},
};

export interface RazorpayOrder {
	orderId: string;
	amount: number;
	currency: string;
	key: string;
	plan: Plan;
}

export interface RazorpayVerifyRequest {
	razorpay_order_id: string;
	razorpay_payment_id: string;
	razorpay_signature: string;
	plan: Plan;
}

export interface SubscriptionRecord {
	id: string;
	userId: string;
	razorpaySubscriptionId: string;
	plan: Plan;
	status: "active" | "cancelled" | "past_due" | "paused";
	currentPeriodStart: string;
	currentPeriodEnd: string;
	createdAt: string;
}

export interface InvoiceRecord {
	id: string;
	date: string;
	amount: number;
	status: "paid" | "pending" | "failed";
	plan: Plan;
	receiptUrl: string;
}

export interface BillingData {
	subscription: SubscriptionRecord | null;
	invoices: InvoiceRecord[];
	plan: Plan;
}
