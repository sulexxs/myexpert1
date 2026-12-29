"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Response = { question_id: string; section: string; prompt: string; choices: string[]; selected_choice: number; correct_choice: number | null; is_correct: boolean };
type Attempt = { id: string; student_id: string; student_name: string; email: string; score: number; pass_mark: number; total_questions: number; passed: boolean; started_at: string; submitted_at: string; responses: Response[] };

export function AdminReadinessAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [outcome, setOutcome] = useState("all");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function refresh() {
    setLoading(true); setMessage("");
    try {
      const response = await fetch("/api/admin/readiness-attempts", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Checkpoint attempts could not be loaded.");
      setAttempts(payload.attempts as Attempt[]);
      setSelectedId((current) => payload.attempts.some((item: Attempt) => item.id === current) ? current : payload.attempts[0]?.id ?? "");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Checkpoint attempts could not be loaded."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, []);

  const visibleAttempts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return attempts.filter((attempt) => (outcome === "all" || (outcome === "passed" ? attempt.passed : !attempt.passed)) && (!query || `${attempt.student_name} ${attempt.email}`.toLowerCase().includes(query)));
  }, [attempts, search, outcome]);
  const selected = visibleAttempts.find((attempt) => attempt.id === selectedId) ?? visibleAttempts[0];

  function downloadReport() {
    const cells = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
    const rows = visibleAttempts.map((attempt) => [attempt.student_name, attempt.email, `${attempt.score}/${attempt.total_questions}`, attempt.passed ? "Passed" : "Not passed", new Date(attempt.submitted_at).toISOString()].map(cells).join(","));
    const blob = new Blob([["Student,Email,Score,Outcome,Submitted at", ...rows].join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob); const link = document.createElement("a");
    link.href = url; link.download = "myexpert-checkpoint-attempts.csv"; link.click(); URL.revokeObjectURL(url);
  }

  return <section className="admin-assignment-panel admin-readiness-attempts" aria-label="Review checkpoint attempts">
    <p className="tutor-admin-link"><Link href="/admin">← Back to admin dashboard</Link></p>
    <div className="admin-assignment-heading"><div><span className="section-label">ENGLISH CHECKPOINT</span><h2>Individual attempt records</h2><p>Review scores and submitted answers. The learner’s selected answer and the correct answer are shown for administrator review.</p></div><div className="admin-student-actions"><button className="button button-quiet" type="button" onClick={downloadReport} disabled={loading || visibleAttempts.length === 0}>Download report</button><button className="button button-quiet" type="button" onClick={() => void refresh()} disabled={loading}>Refresh</button></div></div>
    {message && <p className="module-one-save-state admin-assignment-message" role="status">{message}</p>}
    {loading ? <p>Loading checkpoint attempts…</p> : attempts.length === 0 ? <div className="status-panel"><h3>No completed attempts yet</h3><p>Submitted learner attempts will appear here with scores and answer details.</p></div> : <div className="admin-attempt-layout">
      <aside className="admin-attempt-list"><label>Find a learner<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name or email" /></label><label>Result<select value={outcome} onChange={(event) => setOutcome(event.target.value)}><option value="all">All results</option><option value="passed">Passed</option><option value="not-passed">Not passed</option></select></label><div className="admin-attempt-list-heading"><strong>Attempts</strong><span>{visibleAttempts.length} shown · latest 100</span></div>{visibleAttempts.length === 0 ? <p>No attempts match those filters.</p> : <ul>{visibleAttempts.map((attempt) => <li key={attempt.id}><button type="button" className={attempt.id === selected?.id ? "is-selected" : ""} onClick={() => setSelectedId(attempt.id)}><strong>{attempt.student_name}</strong><span>{attempt.email || "No email"}</span><span>{new Date(attempt.submitted_at).toLocaleString()}</span><b className={attempt.passed ? "is-passed" : "is-not-passed"}>{attempt.score}/{attempt.total_questions} · {attempt.passed ? "Passed" : "Not passed"}</b></button></li>)}</ul>}</aside>
      <div className="admin-attempt-detail">{selected ? <><div className="admin-attempt-summary"><div><span className="section-label">ATTEMPT SUMMARY</span><h3>{selected.student_name}</h3><p>{selected.email || "Email unavailable"}</p></div><strong className={selected.passed ? "is-passed" : "is-not-passed"}>{selected.score}/{selected.total_questions} · {selected.passed ? "Passed" : "Not passed"}</strong></div><p className="admin-attempt-meta">Started {new Date(selected.started_at).toLocaleString()} · Submitted {new Date(selected.submitted_at).toLocaleString()} · Pass mark {selected.pass_mark}/{selected.total_questions}</p><div className="admin-attempt-answers"><h3>Answer review <span>{selected.responses.filter((item) => item.is_correct).length} correct of {selected.responses.length} recorded</span></h3>{selected.responses.map((answer) => <article key={answer.question_id} className={answer.is_correct ? "is-correct" : "is-incorrect"}><div className="admin-attempt-answer-top"><span>{answer.question_id} · {answer.section}</span><strong>{answer.is_correct ? "Correct" : "Incorrect"}</strong></div><h4>{answer.prompt}</h4><p>Learner chose: <strong>{answer.choices[answer.selected_choice] ?? "Unavailable"}</strong></p>{!answer.is_correct && <p>Correct answer: <strong>{answer.correct_choice === null ? "Unavailable" : answer.choices[answer.correct_choice] ?? "Unavailable"}</strong></p>}</article>)}</div></> : <p>Select an attempt to see its answer details.</p>}</div>
    </div>}
  </section>;
}
