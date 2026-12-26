"use client";

import { useState } from "react";

export function PaymentButton({ applicationId }: { applicationId: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function startCheckout() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/payments/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId }),
      });
      const result = (await response.json()) as { authorizationUrl?: string; error?: string };
      if (!response.ok || !result.authorizationUrl) throw new Error(result.error || "Could not start checkout.");
      window.location.assign(result.authorizationUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not start checkout.");
      setBusy(false);
    }
  }

  return (
    <div className="payment-action">
      {error && <p className="auth-message auth-error" role="alert">{error}</p>}
      <button className="button button-gold" disabled={busy} onClick={startCheckout} type="button">
        {busy ? "Opening secure checkout…" : "Pay ₦20,000 with Paystack"}
      </button>
      <p className="field-hint">Your payment is verified securely before course access is enabled.</p>
    </div>
  );
}
