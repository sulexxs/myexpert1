"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CourseModule } from "../lib/later-module-content";

export function CourseModuleView({ module, previewMode = false }: { module: CourseModule; previewMode?: boolean }) {
  const [active, setActive] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [scenarioChoice, setScenarioChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean[]>(Array(3).fill(false));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState(false);
  const autoCompletionAttempted = useRef(new Set<string>());
  const lesson = module.lessons[active];
  const ready = choice === lesson.answer && scenarioChoice === lesson.scenario.answer && checked.every(Boolean);
  const finishedCount = useMemo(() => module.lessons.filter((item) => completed.includes(item.key)).length, [completed, module.lessons]);

  useEffect(() => {
    if (previewMode) { setLoading(false); return; }
    let alive = true;
    fetch("/api/classroom/progress", { cache: "no-store" }).then(async (response) => {
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not load progress");
      if (alive) setCompleted(Array.isArray(payload.completedLessons) ? payload.completedLessons.filter((key: string) => module.lessons.some((item) => item.key === key)) : []);
    }).catch(() => { if (alive) setLoadError(true); }).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [module.lessons, previewMode]);

  function selectLesson(index: number) {
    setActive(index); setChoice(null); setScenarioChoice(null); setChecked(Array(3).fill(false)); setMessage("");
  }

  async function markComplete() {
    if (!ready || saving) return;
    if (previewMode) { setCompleted((previous) => previous.includes(lesson.key) ? previous : [...previous, lesson.key]); setMessage("Preview only. This lesson progress is not saved to a student account."); return; }
    setSaving(true); setMessage("");
    try {
      const response = await fetch("/api/classroom/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonKey: lesson.key }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Progress could not be saved.");
      setCompleted((previous) => previous.includes(lesson.key) ? previous : [...previous, lesson.key]); setMessage("Lesson complete. Your progress is saved to your account.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Progress could not be saved. Please try again."); }
    finally { setSaving(false); }
  }

  useEffect(() => {
    if (!ready || loading || saving || completed.includes(lesson.key) || autoCompletionAttempted.current.has(lesson.key)) return;
    autoCompletionAttempted.current.add(lesson.key);
    void markComplete();
  }, [active, completed, lesson.key, loading, ready, saving]);

  return <section className="module-one" aria-label={`Module ${module.number} lessons`}>
    {previewMode && <div className="notice module-one-complete"><strong>Free course preview.</strong> You can work through these lessons without payment. Sign in to save your progress.</div>}
    <aside className="module-one-sidebar">
      <div className="prep-progress-copy"><span>MODULE PROGRESS</span><strong>{finishedCount}/{module.lessons.length}</strong></div>
      <div className="prep-progress-track" role="progressbar" aria-label={`Module ${module.number} progress`} aria-valuemin={0} aria-valuemax={module.lessons.length} aria-valuenow={finishedCount}><span style={{ width: `${(finishedCount / module.lessons.length) * 100}%` }} /></div>
      <ol className="prep-lesson-list">{module.lessons.map((item, index) => <li key={item.key}><button type="button" className={`prep-lesson-link ${active === index ? "is-current" : ""}`} aria-current={active === index ? "step" : undefined} onClick={() => selectLesson(index)}><span className="prep-lesson-number">{completed.includes(item.key) ? "✓" : String(index + 1).padStart(2, "0")}</span><span><strong>{item.title}</strong><small>{item.time}{completed.includes(item.key) ? " · Complete" : ""}</small></span></button></li>)}</ol>
    </aside>
    <div className="module-one-main">
      <div className="prep-topline"><span>LESSON {String(active + 1).padStart(2, "0")} OF {module.lessons.length}</span><span>{lesson.time}</span></div>
      <h2>{lesson.title}</h2><p className="prep-explanation">{lesson.intro}</p>
      <div className="module-one-deep-dive">{lesson.sections.map((section) => <section className="module-one-content" key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}</section>)}</div>
      {lesson.resources?.length ? <div className="module-one-resources"><h3>Reference guides</h3><p>Platform controls can vary by account and device. Use the current help page when you need to check a feature.</p><ul>{lesson.resources.map((resource) => <li key={resource.url}><a href={resource.url} target="_blank" rel="noreferrer">{resource.label} <span aria-hidden="true">↗</span></a></li>)}</ul></div> : null}
      <section className="prep-practice"><span className="section-label">CHECK YOUR UNDERSTANDING</span><h3>{lesson.question}</h3>
        <div className="prep-choices">{lesson.choices.map((text, index) => <button type="button" key={text} className={`prep-choice ${choice === index ? "is-selected" : ""} ${choice === index && choice === lesson.answer ? "is-correct" : ""} ${choice === index && choice !== lesson.answer ? "is-incorrect" : ""}`} onClick={() => setChoice(index)} aria-pressed={choice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>
        {choice !== null && <p className={`prep-feedback ${choice === lesson.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.rationale[choice]}</p>}
        <section className="module-one-scenario"><span className="section-label">PRACTISE A REAL SITUATION</span><h3>{lesson.scenario.prompt}</h3><div className="prep-choices">{lesson.scenario.choices.map((text, index) => <button type="button" key={text} className={`prep-choice ${scenarioChoice === index ? "is-selected" : ""} ${scenarioChoice === index && scenarioChoice === lesson.scenario.answer ? "is-correct" : ""} ${scenarioChoice === index && scenarioChoice !== lesson.scenario.answer ? "is-incorrect" : ""}`} onClick={() => setScenarioChoice(index)} aria-pressed={scenarioChoice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>{scenarioChoice !== null && <p className={`prep-feedback ${scenarioChoice === lesson.scenario.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.scenario.feedback[scenarioChoice]}</p>}</section>
        <div className="module-one-checklist"><h4>Put it into practice</h4><p>Complete these actions. This lesson will be marked complete automatically when you finish.</p>{lesson.practice.map((item, index) => <label key={item}><input type="checkbox" checked={checked[index]} onChange={(event) => { const next = [...checked]; next[index] = event.target.checked; setChecked(next); setMessage(""); }} /><span>{item}</span></label>)}</div>
      </section>
      <div className="module-one-actions"><p className="module-one-save-state" role="status">{loading ? "Loading your saved progress…" : loadError ? "Your lesson is available, but saved progress could not be loaded. Refresh this page to try again." : message || (completed.includes(lesson.key) ? "This lesson is saved as complete." : "Complete both checks and the action plan; this lesson will then be marked automatically.")}</p>{(loadError || (message && !completed.includes(lesson.key))) && <button className="button button-gold" type="button" disabled={!ready || saving || loading} onClick={markComplete}>{saving ? "Saving…" : "Retry saving completion"}</button>}</div>
      {finishedCount === module.lessons.length && <div className="notice module-one-complete"><strong>{module.title} complete.</strong> {module.summary} {previewMode ? "This preview progress is temporary." : "Your progress is saved to your account."}</div>}
      <nav className="module-one-nav" aria-label={`Module ${module.number} lesson navigation`}><button type="button" className="button button-quiet" disabled={active === 0} onClick={() => selectLesson(active - 1)}>← Previous lesson</button><button type="button" className="button button-quiet" disabled={active === module.lessons.length - 1} onClick={() => selectLesson(active + 1)}>Next lesson →</button></nav>
    </div>
  </section>;
}
