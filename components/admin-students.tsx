"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Student = { id: string; full_name: string; email: string; created_at: string; suspended: boolean; lessons_completed: number; assignments_submitted: number; assignments_reviewed: number; enrolled: boolean };

export function AdminStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  async function refresh() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/students", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Student accounts could not be loaded.");
      setStudents(payload.students as Student[]);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Student accounts could not be loaded.");
    } finally { setLoading(false); }
  }

  useEffect(() => { void refresh(); }, []);
  const visibleStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query ? students.filter((student) => `${student.full_name} ${student.email}`.toLowerCase().includes(query)) : students;
  }, [students, search]);

  async function setStatus(student: Student) {
    const action = student.suspended ? "reactivate" : "suspend";
    setBusyId(student.id); setMessage("");
    try {
      const response = await fetch("/api/admin/students", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: student.id, action }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The student account could not be updated.");
      setStudents((current) => current.map((item) => item.id === student.id ? { ...item, suspended: Boolean(payload.suspended) } : item));
      setMessage(payload.suspended ? `${student.full_name}’s sign-in has been suspended.` : `${student.full_name} can sign in again.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : "The student account could not be updated."); }
    finally { setBusyId(""); }
  }

  function downloadReport() {
    const columns = ["Name", "Email", "Account status", "Enrolment", "Lessons completed", "Assignments submitted", "Assignments reviewed", "Registered"];
    const escapeCell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
    const rows = visibleStudents.map((student) => [student.full_name, student.email, student.suspended ? "Suspended" : "Active", student.enrolled ? "Enrolled" : "Preview account", student.lessons_completed, student.assignments_submitted, student.assignments_reviewed, new Date(student.created_at).toISOString().slice(0, 10)].map(escapeCell).join(","));
    const blob = new Blob([[columns.map(escapeCell).join(","), ...rows].join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "myexpert-student-report.csv"; link.click();
    URL.revokeObjectURL(url);
  }

  return <section className="admin-assignment-panel" aria-label="Manage student accounts">
    <p className="tutor-admin-link"><Link href="/admin">← Back to admin dashboard</Link></p>
    <div className="admin-assignment-heading"><div><span className="section-label">STUDENT MANAGEMENT</span><h2>Student activity</h2><p>Review lesson completion and assignment status. Suspending an account blocks sign-in while preserving its course work and submissions.</p></div><div className="admin-student-actions"><button className="button button-quiet" type="button" onClick={downloadReport} disabled={loading || students.length === 0}>Download report</button><button className="button button-quiet" type="button" onClick={() => void refresh()} disabled={loading}>Refresh</button></div></div>
    {message && <p className="module-one-save-state admin-assignment-message" role="status">{message}</p>}
    {loading ? <p>Loading student accounts…</p> : students.length === 0 ? <p>No student accounts with profiles were found yet.</p> : <>
      <label className="admin-student-search">Find a student<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name or email" /></label>
      <div className="admin-assignment-list"><div className="admin-assignment-list-top"><h3>Student accounts</h3><span>{visibleStudents.length} of {students.length}</span></div><ul>{visibleStudents.map((student) => <li key={student.id} className="admin-student-row"><div className="admin-student-identity"><strong>{student.full_name}</strong><span>{student.email || "No email available"}</span><span>{student.enrolled ? "Enrolled" : "Preview account"} · {student.suspended ? "Sign-in suspended" : "Account active"}</span></div><div className="admin-student-activity"><span><strong>{student.lessons_completed}</strong> lessons complete</span><span><strong>{student.assignments_submitted}</strong> submissions · <strong>{student.assignments_reviewed}</strong> reviewed</span></div><button type="button" className={`button ${student.suspended ? "button-gold" : "button-quiet"}`} disabled={Boolean(busyId)} onClick={() => void setStatus(student)}>{busyId === student.id ? "Saving…" : student.suspended ? "Reactivate" : "Suspend sign-in"}</button></li>)}</ul></div>
    </>}
  </section>;
}
