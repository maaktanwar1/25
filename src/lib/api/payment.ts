import type {
	BillingData,
	InvoiceRecord,
	RazorpayOrder,
	SubscriptionRecord,
} from "@/types/payment";
import type { Plan } from "@/types/database";
import { PLAN_CONFIGS } from "@/types/payment";

/** Mock subscription store */
let mockSubscription: SubscriptionRecord | null = null;

const mockInvoices: InvoiceRecord[] = [
	{
		id: "inv_mock_001",
		date: new Date(Date.now() - 86_400_000 * 30).toISOString(),
		amount: 588.82,
		status: "paid",
		plan: "pro",
		receiptUrl: "#",
	},
	{
		id: "inv_mock_002",
		date: new Date(Date.now() - 86_400_000 * 60).toISOString(),
		amount: 588.82,
		status: "paid",
		plan: "pro",
		receiptUrl: "#",
	},
];

export async function createOrder(
	plan: Exclude<Plan, "free">,
): Promise<RazorpayOrder> {
	const config = PLAN_CONFIGS[plan];
	const orderId = `order_mock_${Date.now()}`;
	return {
		orderId,
		amount: Math.round(config.totalPrice * 100), // paise
		currency: "INR",
		key: "rzp_test_mock_key",
		plan,
	};
}

export async function verifyPayment(
	_orderId: string,
	_paymentId: string,
	_signature: string,
	plan: Exclude<Plan, "free">,
): Promise<{ success: boolean; plan: Plan }> {
	// In production: verify HMAC signature with Razorpay secret
	// Mock: always succeed
	const now = new Date();
	const periodEnd = new Date(now);
	periodEnd.setMonth(periodEnd.getMonth() + 1);

	mockSubscription = {
		id: `sub_mock_${Date.now()}`,
		userId: "mock_user",
		razorpaySubscriptionId: `rsub_mock_${Date.now()}`,
		plan,
		status: "active",
		currentPeriodStart: now.toISOString(),
		currentPeriodEnd: periodEnd.toISOString(),
		createdAt: now.toISOString(),
	};

	return { success: true, plan };
}

export async function getBillingData(plan: Plan): Promise<BillingData> {
	return {
		subscription: mockSubscription,
		invoices: plan === "free" ? [] : mockInvoices,
		plan,
	};
}

export async function cancelSubscription(): Promise<{ success: boolean }> {
	if (mockSubscription) {
		mockSubscription = { ...mockSubscription, status: "cancelled" };
	}
	return { success: true };
}
