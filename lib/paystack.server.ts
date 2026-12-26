import { createHmac, timingSafeEqual } from "node:crypto";
import { createAdminClient } from "./supabase/admin";

type PaymentOrder = {
  reference: string;
  application_id: string;
  student_id: string;
  programme_id: string;
  amount_minor: number | string;
  currency_code: string;
  status: string;
};

type PaystackVerification = {
  status: boolean;
  message: string;
  data?: {
    id: number;
    status: string;
    reference: string;
    amount: number;
    currency: string;
  };
};

function getSecretKey() {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("Paystack has not been configured yet.");
  return key;
}

export async function initializePaystackTransaction(input: {
  email: string;
  amountMinor: number;
  currency: string;
  reference: string;
  callbackUrl: string;
  applicationId: string;
  programmeId: string;
}) {
  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getSecretKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: input.email,
      amount: String(input.amountMinor),
      currency: input.currency,
      reference: input.reference,
      callback_url: input.callbackUrl,
      metadata: {
        application_id: input.applicationId,
        programme_id: input.programmeId,
      },
    }),
    cache: "no-store",
  });

  const result = (await response.json()) as {
    status?: boolean;
    message?: string;
    data?: { authorization_url?: string; reference?: string };
  };

  if (!response.ok || !result.status || !result.data?.authorization_url) {
    throw new Error(result.message || "Paystack could not start checkout.");
  }

  return result.data.authorization_url;
}

export function isValidPaystackSignature(rawBody: Buffer, signature: string | null) {
  if (!signature) return false;
  if (signature.startsWith("t=")) {
    const webhookSecret = process.env.PAYSTACK_WEBHOOK_SECRET;
    if (!webhookSecret) return false;
    let timestamp = "";
    const signatures: string[] = [];
    for (const item of signature.split(",")) {
      const separator = item.indexOf("=");
      if (separator < 0) continue;
      const name = item.slice(0, separator).trim();
      const value = item.slice(separator + 1).trim();
      if (name === "t") timestamp = value;
      if (name === "v1") signatures.push(value.slice(value.indexOf(":") + 1));
    }
    const seconds = Number(timestamp);
    if (!/^\d+$/.test(timestamp) || !Number.isFinite(seconds) || Math.abs(Date.now() / 1000 - seconds) > 300) return false;
    const expected = createHmac("sha512", webhookSecret).update(`${timestamp}.`).update(rawBody).digest();
    return signatures.some((hex) => {
      if (!/^[0-9a-f]{128}$/.test(hex)) return false;
      return timingSafeEqual(expected, Buffer.from(hex, "hex"));
    });
  }

  const expected = createHmac("sha512", getSecretKey()).update(rawBody).digest();
  if (!/^[0-9a-f]{128}$/i.test(signature)) return false;
  const provided = Buffer.from(signature, "hex");
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

export async function verifyAndRecordPaystackPayment(reference: string) {
  const admin = createAdminClient();
  const { data: orderData, error: orderError } = await admin
    .from("payment_orders")
    .select("reference, application_id, student_id, programme_id, amount_minor, currency_code, status")
    .eq("reference", reference)
    .maybeSingle();

  if (orderError) throw orderError;
  if (!orderData) return { ok: false as const, reason: "Payment reference was not found." };
  const order = orderData as PaymentOrder;

  if (order.status === "paid") return { ok: true as const };
  if (order.status !== "pending") return { ok: false as const, reason: "This payment is no longer pending." };

  const response = await fetch(
    `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
    { headers: { Authorization: `Bearer ${getSecretKey()}` }, cache: "no-store" },
  );
  const verification = (await response.json()) as PaystackVerification;
  const transaction = verification.data;

  if (!response.ok || !verification.status || !transaction) {
    return { ok: false as const, reason: verification.message || "Paystack could not verify this payment." };
  }
  if (
    transaction.reference !== order.reference ||
    transaction.status !== "success" ||
    transaction.amount !== Number(order.amount_minor) ||
    transaction.currency !== order.currency_code
  ) {
    return { ok: false as const, reason: "The payment details do not match this programme order." };
  }

  const { error: paymentError } = await admin
    .from("payment_orders")
    .update({ status: "paid", provider_transaction_id: String(transaction.id), paid_at: new Date().toISOString() })
    .eq("reference", order.reference)
    .eq("status", "pending");
  if (paymentError) throw paymentError;

  const { error: enrolmentError } = await admin.from("student_enrolments").upsert(
    {
      student_id: order.student_id,
      programme_id: order.programme_id,
      application_id: order.application_id,
      payment_reference: order.reference,
      payment_verified_at: new Date().toISOString(),
    },
    { onConflict: "student_id,programme_id", ignoreDuplicates: true },
  );
  if (enrolmentError) throw enrolmentError;

  return { ok: true as const };
}
