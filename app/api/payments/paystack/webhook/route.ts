import { NextResponse } from "next/server";
import { isValidPaystackSignature, verifyAndRecordPaystackPayment } from "../../../../../lib/paystack.server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rawBody = Buffer.from(await request.arrayBuffer());
  let valid = false;
  try {
    const signature = request.headers.get("paystack-signature") || request.headers.get("x-paystack-signature");
    valid = isValidPaystackSignature(rawBody, signature);
  } catch {
    return NextResponse.json({ error: "Paystack is not configured." }, { status: 503 });
  }
  if (!valid) return NextResponse.json({ error: "Invalid Paystack signature." }, { status: 401 });

  try {
    const event = JSON.parse(rawBody.toString("utf8")) as { event?: string; data?: { reference?: string } };
    if (event.event === "charge.success" && event.data?.reference) {
      await verifyAndRecordPaystackPayment(event.data.reference);
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Could not process this payment event." }, { status: 500 });
  }
}
