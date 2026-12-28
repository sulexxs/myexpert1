"use client";

import { useState } from "react";

type Question = { id: string; section: string; prompt: string; choices: string[] };
type Result = { score: number; totalQuestions: number; passMark: number; passed: boolean };

export function ReadinessCheck() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function start() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/readiness-check/start", { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We could not start the checkpoint.");
      setQuestions(data.questions); setAttemptId(data.attemptId); setAnswers({}); setCurrent(0); setResult(null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not start the checkpoint.");
    } finally { setBusy(false); }
  }

  async function submit() {
    if (!attemptId) return;
    if (Object.keys(answers).length !== 50) { setMessage("Please answer all 50 questions before submitting."); return; }
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/readiness-check/submit", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attemptId, answers: Object.entries(answers).map(([questionId, choice]) => ({ questionId, choice })) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We could not save your result.");
      setResult(data);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not save your result.");
    } finally { setBusy(false); }
  }

  if (result) return <section className="readiness-result" aria-live="polite">
    <span className="section-label">CHECKPOINT RESULT</span>
    <h2>{result.passed ? "You passed the English checkpoint." : "Keep practising and try again."}</h2>
    <p className="readiness-score">{result.score}<span> / {result.totalQuestions}</span></p>
    <p>{result.passed ? "You met the 30/50 course checkpoint. Your classroom pathway is now open." : `You need at least ${result.passMark}/50 to move on to the teaching modules.`}</p>
    <p className="readiness-disclaimer">This is a required course checkpoint, not an admission decision.</p>
    {result.passed && <a className="button button-gold" href="/classroom">Go to my classroom <span aria-hidden="true">→</span></a>}
    {!result.passed && <button className="button button-gold" onClick={start} disabled={busy}>{busy ? "Starting…" : "Start another attempt"}</button>}
  </section>;

  if (!attemptId) return <div className="readiness-start">
    <div className="readiness-facts"><span><strong>50</strong> questions</span><span><strong>30/50</strong> to pass</span><span><strong>Course</strong> checkpoint</span></div>
    <p>Take the optional <a href="/preparation">60-minute preparation class</a> first, or skip it and begin the checkpoint. Your course enrolment must be confirmed before you can start.</p>
    {message && <p className="auth-message auth-error" role="alert">{message}</p>}
    <button className="button button-gold" onClick={start} disabled={busy}>{busy ? "Checking course access…" : "Start English checkpoint"}</button>
  </div>;

  const question = questions[current];
  const unanswered = questions.length - Object.keys(answers).length;
  return <section className="readiness-test" aria-label="English readiness checkpoint">
    <div className="readiness-test-top"><span>{question.section}</span><strong>Question {current + 1} of {questions.length}</strong></div>
    <div className="prep-progress-track"><span style={{ width: `${((current + 1) / questions.length) * 100}%` }} /></div>
    <h2>{question.prompt}</h2>
    <div className="readiness-choices">{question.choices.map((choice, index) => <button type="button" key={choice} className={`readiness-choice${answers[question.id] === index ? " is-selected" : ""}`} aria-pressed={answers[question.id] === index} onClick={() => setAnswers((previous) => ({ ...previous, [question.id]: index }))}><span>{String.fromCharCode(65 + index)}</span>{choice}</button>)}</div>
    <div className="readiness-question-nav"><button className="button button-quiet" onClick={() => setCurrent((value) => Math.max(0, value - 1))} disabled={current === 0}>Previous</button><span>{Object.keys(answers).length} answered · {unanswered} remaining</span>{current < questions.length - 1 ? <button className="button button-gold" onClick={() => setCurrent((value) => value + 1)}>Next question</button> : <button className="button button-gold" onClick={submit} disabled={busy}>{busy ? "Submitting…" : "Submit checkpoint"}</button>}</div>
    <div className="readiness-number-nav" aria-label="Choose a question">{questions.map((item, index) => <button key={item.id} type="button" aria-label={`Question ${index + 1}${answers[item.id] !== undefined ? ", answered" : ", unanswered"}`} aria-current={current === index ? "step" : undefined} className={`${current === index ? "is-current " : ""}${answers[item.id] !== undefined ? "is-answered" : ""}`} onClick={() => setCurrent(index)}>{index + 1}</button>)}</div>
    {message && <p className="auth-message auth-error" role="alert">{message}</p>}
  </section>;
}
