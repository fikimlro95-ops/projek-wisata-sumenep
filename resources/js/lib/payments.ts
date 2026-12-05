// Payment gateway abstraction — mock implementation untuk demo.
// Ganti dengan Midtrans/Xendit/Duitku dengan mengimplementasikan PaymentGateway.

import type { PaymentMethod } from "./store";

export interface PaymentGateway {
  createCharge(input: { bookingCode: string; amount: number; method: PaymentMethod }): Promise<{
    reference: string;
    vaNumber?: string;
    qrPayload?: string;
    expiresAt: string;
  }>;
  verify(reference: string): Promise<{ status: "PENDING" | "SUCCESS" | "FAILED" }>;
}

class MockPaymentGateway implements PaymentGateway {
  async createCharge(input: { bookingCode: string; amount: number; method: PaymentMethod }) {
    const reference = `PAY-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    return {
      reference,
      vaNumber: input.method !== "QRIS" ? `8808${String(Math.floor(Math.random() * 1e10)).padStart(10, "0")}` : undefined,
      qrPayload: input.method === "QRIS" ? `PANTAIGOQR|${input.bookingCode}|${input.amount}` : undefined,
      expiresAt: new Date(Date.now() + 30 * 60_000).toISOString(),
    };
  }
  async verify() {
    // Mock: selalu sukses (dipanggil setelah simulasi pembayaran di UI).
    return { status: "SUCCESS" as const };
  }
}

let gateway: PaymentGateway | null = null;
export function paymentGateway(): PaymentGateway {
  if (!gateway) {
    // if (process.env.PAYMENT_API_KEY) gateway = new MidtransGateway(...)
    gateway = new MockPaymentGateway();
  }
  return gateway;
}

export const PAYMENT_METHODS: { id: PaymentMethod; label: string; group: "QRIS" | "Virtual Account"; hint?: string }[] = [
  { id: "QRIS", label: "QRIS", group: "QRIS", hint: "Scan dengan GoPay, OVO, DANA, ShopeePay, m-banking" },
  { id: "VA_BCA", label: "BCA Virtual Account", group: "Virtual Account" },
  { id: "VA_MANDIRI", label: "Mandiri Virtual Account", group: "Virtual Account" },
  { id: "VA_BNI", label: "BNI Virtual Account", group: "Virtual Account" },
  { id: "VA_BRI", label: "BRI Virtual Account", group: "Virtual Account" },
];

export const PLATFORM_COMMISSION_RATE = 0.1; // 10–12% komisi tiket (BMC)
export const ADMIN_FEE = 3000; // biaya administrasi per booking (BMC)
