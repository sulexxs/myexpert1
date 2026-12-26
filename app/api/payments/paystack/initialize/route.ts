import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { initializePaystackTransaction } from "../../../../../lib/paystack.server";
import { createAdminClient } from "../../../../../lib/supabase/admin";
import { createClient } from "../../../../../lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user?.email) {
    return NextResponse.json({ error: "Please log in again before starting payment." }, { status: 401 });
  }

  let applicationId = "";
  try {
    const body = (await request.json()) as { applicationId?: unknown };
    applicationId = typeof body.applicationId === "string" ? body.applicationId : "";
  } catch {
    return NextResponse.json({ error: "The application details were not valid." }, { status: 400 });
  }
  if (!applicationId) return NextResponse.json({ error: "Submit your application before payment." }, { status: 400 });

  const { data: application, error: applicationError } = await supabase
    .from("applications")
    .select("id, applicant_id, programme_id, status")
    .eq("id", applicationId)
    .eq("applicant_id", user.id)
    .eq("status", "submitted")
    .maybeSingle();
  if (applicationError) return NextResponse.json({ error: "Could not check your application." }, { status: 500 });
  if (!application) return NextResponse.json({ error: "Submit your application details before paying." }, { status: 400 });

  const admin = createAdminClient();
  const { data: programme, error: programmeError } = await admin
    .from("programmes")
    .select("id, fee_minor_units, currency_code, is_published")
    .eq("id", application.programme_id)
    .maybeSingle();
  if (programmeError || !programme?.is_published || !programme.fee_minor_units || programme.currency_code !== "NGN") {
    console.error("Payment programme lookup failed", {
      hasError: Boolean(programmeError),
      errorCode: programmeError?.code ?? null,
      errorMessage: programmeError?.message ?? null,
      programmeFound: Boolean(programme),
      isPublished: programme?.is_published ?? null,
      hasFee: Boolean(programme?.fee_minor_units),
      currencyCode: programme?.currency_code ?? null,
    });
    return NextResponse.json({ error: "The programme payment settings are not ready." }, { status: 503 });
  }

  const { data: existingEnrolment, error: enrolmentError } = await admin
    .from("student_enrolments")
    .select("id")
    .eq("student_id", user.id)
    .eq("programme_id", application.programme_id)
    .maybeSingle();
  if (enrolmentError) return NextResponse.json({ error: "Could not check your enrolment." }, { status: 500 });
  if (existingEnrolment) return NextResponse.json({ error: "Your payment has already been confirmed." }, { status: 409 });

  const reference = `MX-${randomUUID()}`;
  const { error: orderError } = await admin.from("payment_orders").insert({
    reference,
    application_id: application.id,
    student_id: user.id,
    programme_id: programme.id,
    amount_minor: programme.fee_minor_units,
    currency_code: programme.currency_code,
  });
  if (orderError) return NextResponse.json({ error: "Could not create your payment request." }, { status: 500 });

  try {
    const callbackUrl = new URL("/api/payments/paystack/callback", request.url);
    const authorizationUrl = await initializePaystackTransaction({
      email: user.email,
      amountMinor: Number(programme.fee_minor_units),
      currency: programme.currency_code,
      reference,
      callbackUrl: callbackUrl.toString(),
      applicationId: application.id,
      programmeId: programme.id,
    });
    return NextResponse.json({ authorizationUrl });
  } catch (error) {
    await admin.from("payment_orders").update({ status: "failed" }).eq("reference", reference).eq("status", "pending");
    const message = error instanceof Error ? error.message : "Could not start Paystack checkout.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
