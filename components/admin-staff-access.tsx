"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Account = { id: string; full_name: string; email: string; tutor: boolean };

export function AdminStaffAccess() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [message, setMessage] = useState("");

  async function refresh() {
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/staff", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Accounts could not be loaded.");
      setAccounts(payload.accounts as Account[]);
      setCurrentUserId(payload.currentUserId as string);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Accounts could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refresh(); }, []);

  async function setTutorRole(account: Account, grant: boolean) {
    setBusyId(account.id);
    setMessage("");
    try {
      const response = await fetch("/api/admin/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: account.id, action: grant ? "grant_tutor" : "revoke_tutor" }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Tutor access could not be changed.");
      setMessage(grant ? `Tutor access granted to ${account.full_name}.` : `Tutor access removed from ${account.full_name}.`);
      await refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Tutor access could not be changed.");
    } finally {
      setBusyId("");
    }
  }

  return <section className="admin-assignment-panel" aria-label="Manage staff access">
    <p className="tutor-admin-link"><Link href="/admin">← Back to admin dashboard</Link></p>
    <div className="admin-assignment-heading"><div><span className="section-label">ACCOUNT ACCESS</span><h2>Grant tutor access to an account</h2><p>First create the person’s account through registration. Then grant tutor access here. Tutor access allows them to review assigned student submissions.</p></div><button className="button button-quiet" type="button" onClick={() => void refresh()} disabled={loading}>Refresh</button></div>
    {message && <p className="module-one-save-state admin-assignment-message" role="status">{message}</p>}
    {loading ? <p>Loading accounts…</p> : accounts.length === 0 ? <p>No registered accounts with profiles were found yet.</p> : <div className="admin-assignment-list"><div className="admin-assignment-list-top"><h3>Registered accounts</h3><span>{accounts.length} total</span></div><ul>{accounts.map((account) => <li key={account.id}><div><strong>{account.full_name}{account.id === currentUserId ? " · Your admin account" : ""}</strong><span>{account.email}</span></div>{account.id === currentUserId ? <span className="admin-role-badge">Administrator</span> : <button type="button" className={`button ${account.tutor ? "button-quiet" : "button-gold"}`} disabled={Boolean(busyId)} onClick={() => void setTutorRole(account, !account.tutor)}>{busyId === account.id ? "Saving…" : account.tutor ? "Remove tutor access" : "Grant tutor access"}</button>}</li>)}</ul></div>}
  </section>;
}
