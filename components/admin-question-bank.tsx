"use client";

import { useEffect, useMemo, useState } from "react";

type Question = { id: string; section: string; prompt: string; choices: string[]; correct_choice: number; is_active: boolean; updated_at: string };

export function AdminQuestionBank() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [section, setSection] = useState("");
  const [prompt, setPrompt] = useState("");
  const [choices, setChoices] = useState(["", "", "", ""]);
  const [correctChoice, setCorrectChoice] = useState(0);
  const [active, setActive] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const selected = useMemo(() => questions.find((item) => item.id === selectedId), [questions, selectedId]);

  async function load(keepId?: string) {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/question-bank", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load the question bank.");
      setQuestions(data.questions);
      const id = keepId && data.questions.some((item: Question) => item.id === keepId) ? keepId : data.questions[0]?.id ?? "";
      setSelectedId(id);
      const question = data.questions.find((item: Question) => item.id === id);
      if (question) { setSection(question.section); setPrompt(question.prompt); setChoices(question.choices); setCorrectChoice(question.correct_choice); setActive(question.is_active); }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not load the question bank."); }
    finally { setBusy(false); }
  }

  useEffect(() => { void load(); }, []);

  function choose(id: string) {
    setSelectedId(id);
    const question = questions.find((item) => item.id === id);
    if (question) { setSection(question.section); setPrompt(question.prompt); setChoices(question.choices); setCorrectChoice(question.correct_choice); setActive(question.is_active); }
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/question-bank", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: selectedId, section, prompt, choices, correctChoice, active }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save the question.");
      setMessage(`${selectedId} saved.`);
      await load(selectedId);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not save the question."); }
    finally { setBusy(false); }
  }

  return <div className="admin-editor-layout">
    <aside className="admin-editor-list"><div className="admin-editor-list-heading"><h2>Question bank</h2><span>{questions.filter((item) => item.is_active).length} active</span></div><p>Choose one question to edit. The checkpoint requires 50 active questions.</p><div className="admin-question-picker">{questions.map((question) => <button type="button" key={question.id} className={question.id === selectedId ? "is-selected" : ""} onClick={() => choose(question.id)}><span>{question.id} · {question.section}</span><strong>{question.prompt}</strong><small>{question.is_active ? "Included in checkpoint" : "Paused"}</small></button>)}</div></aside>
    <form className="admin-editor-form" onSubmit={save}>
      {selected ? <><span className="section-label">EDITING {selected.id}</span><label>Section<input value={section} maxLength={80} onChange={(event) => setSection(event.target.value)} /></label><label>Question<textarea required rows={4} maxLength={1200} value={prompt} onChange={(event) => setPrompt(event.target.value)} /></label><fieldset className="admin-choice-editor"><legend>Answer choices</legend>{choices.map((choice, index) => <label key={index}><span><input type="radio" name="correct-answer" checked={correctChoice === index} onChange={() => setCorrectChoice(index)} /> Choice {String.fromCharCode(65 + index)} {correctChoice === index ? "· correct answer" : ""}</span><input required maxLength={300} value={choice} onChange={(event) => setChoices((items) => items.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} /></label>)}</fieldset><label className="admin-question-active"><input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} /> Include this question in the checkpoint</label><p className="admin-question-note">Keep all 50 questions active so learners receive the full checkpoint. Correct answers stay on the server and are never sent to the learner’s browser.</p><button className="button button-gold" type="submit" disabled={busy}>{busy ? "Saving…" : "Save question"}</button></> : <div className="status-panel"><h2>{busy ? "Loading question bank…" : "No questions available"}</h2><p>{message || "Refresh to try again."}</p></div>}
      {message && <p className="auth-message" role="status">{message}</p>}
    </form>
  </div>;
}
