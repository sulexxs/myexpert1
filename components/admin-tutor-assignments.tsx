"use client";

import { useEffect, useState } from "react";

type Person = { id: string; full_name: string };
type Assignment = { student_id: string; tutor_id: string; student_name: string; tutor_name: string; assigned_at: string };
type Payload = { students: Person[]; tutors: Person[]; assignments: Assignment[] };

export function AdminTutorAssignments() {
  const [data, setData] = useState<Payload>({ students: [], tutors: [], assignments: [] });
  const [studentId, setStudentId] = useState("");
  const [tutorId, setTutorId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function refresh() {
    setLoading(true); setMessage("");
    try {
      const response = await fetch("/api/admin/tutor-assignments", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Tutor assignments could not be loaded.");
      setData(payload as Payload);
      setStudentId((current) => current || payload.students[0]?.id || "");
      setTutorId((current) => current || payload.tutors[0]?.id || "");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Tutor assignments could not be loaded."); }
    finally { setLoading(false); }
  }

  useEffect(() => { void refresh(); }, []);

  async function changeAssignment(method: "POST" | "DELETE", student: string, tutor: string) {
    if (saving) return;
    setSaving(true); setMessage("");
    try {
      const response = await fetch("/api/admin/tutor-assignments", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentId: student, tutorId: tutor }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The tutor assignment could not be changed.");
      setMessage(method === "POST" ? "Tutor assigned. They can now review this student’s work." : "Tutor assignment removed.");
      await refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "The tutor assignment could not be changed."); }
    finally { setSaving(false); }
  }

  return <section className="admin-assignment-panel" aria-label="Manage tutor assignments">
    <div className="admin-assignment-heading"><div><span className="section-label">TUTOR MANAGEMENT</span><h2>Connect a tutor and learner</h2><p>Choose a student or applicant profile. Assigned tutors can see and review that learner’s submitted work in the tutor workspace.</p></div><button className="button button-quiet" type="button" onClick={() => void refresh()} disabled={loading}>Refresh</button></div>
    <div className="admin-assignment-form">
      <label className="assignment-field">Student or applicant<select value={studentId} onChange={(event) => setStudentId(event.target.value)} disabled={loading || saving || !data.students.length}><option value="">Select a learner</option>{data.students.map((person) => <option key={person.id} value={person.id}>{person.full_name}</option>)}</select></label>
      <label className="assignment-field">Tutor<select value={tutorId} onChange={(event) => setTutorId(event.target.value)} disabled={loading || saving || !data.tutors.length}><option value="">Select a tutor</option>{data.tutors.map((person) => <option key={person.id} value={person.id}>{person.full_name}</option>)}</select></label>
      <button className="button button-gold" type="button" disabled={loading || saving || !studentId || !tutorId} onClick={() => void changeAssignment("POST", studentId, tutorId)}>{saving ? "Saving…" : "Assign tutor"}</button>
    </div>
    {message && <p className="module-one-save-state admin-assignment-message" role="status">{message}</p>}
    <div className="admin-assignment-list"><div className="admin-assignment-list-top"><h3>Current assignments</h3><span>{data.assignments.length} total</span></div>{loading ? <p>Loading accounts…</p> : !data.tutors.length ? <p>No tutor accounts with the tutor role were found yet.</p> : !data.students.length ? <p>No student or applicant profiles were found yet.</p> : !data.assignments.length ? <p>No tutors have been assigned yet.</p> : <ul>{data.assignments.map((item) => <li key={`${item.student_id}-${item.tutor_id}`}><div><strong>{item.student_name}</strong><span>Assigned to {item.tutor_name}</span></div><button type="button" className="button button-quiet" disabled={saving} onClick={() => void changeAssignment("DELETE", item.student_id, item.tutor_id)}>Remove</button></li>)}</ul>}</div>
  </section>;
}
