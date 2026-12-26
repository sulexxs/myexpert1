import { NextResponse } from "next/server";
import { verifyAndRecordPaystackPayment } from "../../../../../lib/paystack.server";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const reference = url.searchParams.get("reference") || url.searchParams.get("trxref");
  if (!reference) return NextResponse.redirect(new URL("/apply?payment=missing", url.origin));

  try {
    const result = await verifyAndRecordPaystackPayment(reference);
    return NextResponse.redirect(new URL(result.ok ? "/apply?payment=confirmed" : "/apply?payment=pending", url.origin));
  } catch {
    return NextResponse.redirect(new URL("/apply?payment=pending", url.origin));
  }
}
