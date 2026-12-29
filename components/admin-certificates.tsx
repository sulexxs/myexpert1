"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";

type Student = { id: string; full_name: string };
type Certificate = { id: string; certificate_number: string; student_id: string; student_name: string; programme_title: string; issued_at: string; revoked_at: string | null; revoke_reason: string | null };
const checks = [
  ["enrolment", "The student is enrolled in the programme."],
  ["readiness", "The student passed the English readiness checkpoint."],
  ["modules", "The student completed all six curriculum modules."],
  ["assignments", "The student completed all compulsory assignments."],
  ["assessments", "The student passed the required assessments."],
  ["demonstrations", "The student completed and met the grading standard for all three teaching demonstrations."],
] as const;

export function AdminCertificates() {
  const [students, setStudents] = useState<Student[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [studentId, setStudentId] = useState("");
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({});
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function refresh() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/certificates", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Certificate records could not be loaded.");
      setStudents(payload.students as Student[]);
      setCertificates(payload.certificates as Certificate[]);
      setMessage("");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Certificate records could not be loaded."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, []);

  const issuedStudentIds = useMemo(() => new Set(certificates.filter((item) => !item.revoked_at).map((item) => item.student_id)), [certificates]);
  const eligibleOptions = students.filter((student) => !issuedStudentIds.has(student.id));
  const readyToIssue = checks.every(([key]) => confirmed[key]);

  async function issueCertificate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!studentId || !readyToIssue) return;
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/certificates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "issue", studentId, checks: Object.fromEntries(checks.map(([key]) => [key, confirmed[key] === true])) }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The certificate could not be issued.");
      setCertificates((current) => [payload.certificate as Certificate, ...current]);
      setStudentId(""); setConfirmed({});
      setMessage(`Certificate ${payload.certificate.certificate_number} issued. The student can verify it using the public link below.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : "The certificate could not be issued."); }
    finally { setBusy(false); }
  }

  async function revokeCertificate(certificate: Certificate) {
    const reason = (reasons[certificate.id] ?? "").trim();
    if (!reason) { setMessage("Enter a reason before revoking a certificate."); return; }
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/certificates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "revoke", certificateId: certificate.id, reason }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The certificate could not be revoked.");
      setCertificates((current) => current.map((item) => item.id === certificate.id ? { ...item, revoked_at: new Date().toISOString(), revoke_reason: reason } : item));
      setReasons((current) => ({ ...current, [certificate.id]: "" }));
      setMessage(`Certificate ${certificate.certificate_number} has been revoked.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : "The certificate could not be revoked."); }
    finally { setBusy(false); }
  }

  return <section className="admin-assignment-panel admin-certificates" aria-label="Manage completion certificates">
    <p className="tutor-admin-link"><Link href="/admin">← Back to admin dashboard</Link></p>
    <div className="admin-assignment-heading"><div><span className="section-label">CERTIFICATE CONTROL</span><h2>Issue and verify completion</h2><p>Certificates are issued only after an administrator checks each programme requirement. Each record receives a unique reference and a public verification page.</p></div><button className="button button-quiet" type="button" onClick={() => void refresh()} disabled={loading || busy}>Refresh</button></div>
    <div className="notice">This creates a MyExpert Certificate of Completion. It does not represent an externally accredited TEFL/TESOL qualification.</div>
    {message && <p className="module-one-save-state admin-assignment-message" role="status">{message}</p>}
    <form className="admin-certificate-issue" onSubmit={(event) => void issueCertificate(event)}>
      <h3>Issue a certificate</h3>
      <label>Student<select required value={studentId} onChange={(event) => setStudentId(event.target.value)} disabled={loading || busy || eligibleOptions.length === 0}><option value="">Select a student account</option>{eligibleOptions.map((student) => <option key={student.id} value={student.id}>{student.full_name}</option>)}</select></label>
      <fieldset><legend>Confirm completion requirements</legend><p>Review the student’s records before checking each item. All six confirmations are required.</p>{checks.map(([key, label]) => <label key={key}><input type="checkbox" checked={confirmed[key] === true} onChange={(event) => setConfirmed((current) => ({ ...current, [key]: event.target.checked }))} disabled={busy} />{label}</label>)}</fieldset>
      <button className="button button-gold" type="submit" disabled={busy || !studentId || !readyToIssue}>{busy ? "Saving…" : "Issue certificate"}</button>
      {!loading && eligibleOptions.length === 0 && <p className="admin-certificate-help">Every student profile already has an active certificate, or no student profiles exist yet.</p>}
    </form>
    <div className="admin-assignment-list"><div className="admin-assignment-list-top"><h3>Certificate records</h3><span>{certificates.length} total</span></div>{loading ? <p>Loading certificate records…</p> : certificates.length === 0 ? <p>No certificates have been issued.</p> : <ul>{certificates.map((certificate) => <li className="admin-certificate-row" key={certificate.id}><div><strong>{certificate.student_name}</strong><span>{certificate.certificate_number} · {certificate.revoked_at ? "Revoked" : "Valid"}</span><span>Issued {new Date(certificate.issued_at).toLocaleDateString()}</span>{certificate.revoked_at ? <span>Reason: {certificate.revoke_reason}</span> : <Link href={`/certification/verify/${certificate.certificate_number}`} target="_blank" rel="noreferrer">Open public verification page</Link>}</div>{!certificate.revoked_at && <div className="admin-certificate-revoke"><label className="sr-only" htmlFor={`revoke-${certificate.id}`}>Reason for revoking {certificate.certificate_number}</label><input id={`revoke-${certificate.id}`} maxLength={500} placeholder="Reason for revocation" value={reasons[certificate.id] ?? ""} onChange={(event) => setReasons((current) => ({ ...current, [certificate.id]: event.target.value }))} /><button className="button button-quiet" type="button" onClick={() => void revokeCertificate(certificate)} disabled={busy || !(reasons[certificate.id] ?? "").trim()}>Revoke</button></div>}</li>)}</ul>}</div>
  </section>;
}
