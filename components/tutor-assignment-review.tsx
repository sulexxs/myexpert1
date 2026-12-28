"use client";

import { useEffect, useState } from "react";
import { getAssignment } from "../lib/assignment-catalog";

type FileItem = { path: string; name: string; contentType: string; size: number };
type ReviewItem = { id: string; student_id: string; student_name: string; assignment_key: string; response_text: string; external_url: string | null; files: FileItem[]; status: "submitted" | "reviewed" | "revision_requested"; score: number | null; tutor_feedback: string | null; submitted_at: string; reviewed_at: string | null };

export function TutorAssignmentReview() {
  const [submissions, setSubmissions] = useState<ReviewItem[]>([]);
  const [active, setActive] = useState("");
  const [score, setScore] = useState("80");
  const [feedback, setFeedback] = useState("");
  const [decision, setDecision] = useState<"reviewed" | "revision_requested">("reviewed");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const selected = submissions.find((item) => item.id === active) ?? submissions[0];

  async function refresh() {
    setLoading(true); setMessage("");
    try {
      const res = await fetch("/api/assignments/review", { cache: "no-store" });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || "Review queue unavailable.");
      const rows = Array.isArray(payload.submissions) ? payload.submissions as ReviewItem[] : [];
      setSubmissions(rows); setActive((previous) => rows.some((item) => item.id === previous) ? previous : rows[0]?.id ?? "");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Review queue unavailable."); }
    finally { setLoading(false); }
  }

  useEffect(() => { void refresh(); }, []);

  async function saveReview() {
    if (!selected || saving) return;
    setSaving(true); setMessage("");
    try {
      const res = await fetch("/api/assignments/review", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ submissionId: selected.id, status: decision, score: Number(score), feedback }) });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || "Review could not be saved.");
      setSubmissions((previous) => previous.map((item) => item.id === selected.id ? { ...item, ...payload.submission } : item));
      setMessage("Feedback saved. The student can now see this review.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Review could not be saved."); }
    finally { setSaving(false); }
  }

  return <section className="tutor-review" aria-label="Tutor assignment review">
    <aside className="tutor-review-list"><div className="tutor-review-list-top"><div><span className="section-label">PRIVATE TUTOR WORKSPACE</span><h2>Submission queue</h2></div><button type="button" className="button button-quiet" onClick={() => void refresh()} disabled={loading}>Refresh</button></div><p>Only submissions from students assigned to your tutor account are shown.</p>{loading ? <p>Loading submissions…</p> : message && submissions.length === 0 ? <p role="status">{message}</p> : submissions.length === 0 ? <p>No submissions are waiting in your queue.</p> : <ol>{submissions.map((item) => <li key={item.id}><button type="button" className={selected?.id === item.id ? "is-current" : ""} onClick={() => { setActive(item.id); setScore(String(item.score ?? 80)); setFeedback(item.tutor_feedback ?? ""); setDecision(item.status === "revision_requested" ? "revision_requested" : "reviewed"); setMessage(""); }}><span>{getAssignment(item.assignment_key)?.title ?? item.assignment_key}</span><strong>{item.student_name}</strong><small>{item.status === "submitted" ? "Needs review" : item.status === "reviewed" ? "Reviewed" : "Revision requested"} · {new Date(item.submitted_at).toLocaleDateString()}</small></button></li>)}</ol>}</aside>
    <div className="tutor-review-detail">{selected ? <><div className="assignment-detail-top"><span className="feature-number">{getAssignment(selected.assignment_key)?.kind ?? "Assignment"}</span><time dateTime={selected.submitted_at}>{new Date(selected.submitted_at).toLocaleString()}</time></div><h2>{getAssignment(selected.assignment_key)?.title ?? "Student submission"}</h2><p><strong>Student:</strong> {selected.student_name}</p>{selected.response_text && <div className="assignment-review-response"><h3>Written response</h3><p>{selected.response_text}</p></div>}{selected.external_url && <p><a href={selected.external_url} target="_blank" rel="noreferrer">Open the student’s secure link ↗</a></p>}{selected.files?.length > 0 && <section className="assignment-review-files"><h3>Uploaded files</h3><ul>{selected.files.map((file) => <li key={file.path}><a href={`/api/assignments/file?submissionId=${encodeURIComponent(selected.id)}&path=${encodeURIComponent(file.path)}`} target="_blank" rel="noreferrer">Open {file.name} ↗</a><small> · {(file.size / 1_000_000).toFixed(1)} MB</small></li>)}</ul></section>}<section className="assignment-rubric"><h3>Review for evidence</h3><ul><li>Does the work include the requested deliverables?</li><li>Is the language and teaching practice accurate for the learner and task?</li><li>Is the work clear, professional, and safe to share?</li><li>Does the student show reflection and a useful next step?</li></ul><p>Use the academy’s detailed rubric when one is assigned. The score here is a tutor review entry, not an automatic certificate decision.</p></section><section className="assignment-review-form"><h3>Give feedback</h3><label className="assignment-field">Score (0–100)<input type="number" inputMode="numeric" min="0" max="100" value={score} onChange={(event) => setScore(event.target.value)} /></label><label className="assignment-field">Decision<select value={decision} onChange={(event) => setDecision(event.target.value as "reviewed" | "revision_requested")}><option value="reviewed">Reviewed</option><option value="revision_requested">Ask for a revision</option></select></label><label className="assignment-field">Feedback<textarea rows={6} maxLength={12000} value={feedback} onChange={(event) => setFeedback(event.target.value)} placeholder="Name a specific strength, explain what to improve, and give the student a clear next action…" /></label><p className="module-one-save-state" role="status">{message || "Feedback is visible to the student after you save it."}</p><button className="button button-gold" type="button" disabled={saving || !feedback.trim() || Number(score) < 0 || Number(score) > 100} onClick={saveReview}>{saving ? "Saving feedback…" : "Save tutor feedback"}</button></section></> : !loading && <div className="notice">{message || "Your assigned student submissions will appear here."}</div>}</div>
  </section>;
}
