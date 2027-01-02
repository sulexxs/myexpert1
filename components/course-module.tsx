"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { CourseModule } from "../lib/later-module-content";

export function CourseModuleView({ module, previewMode = false, introductionVideo }: { module: CourseModule; previewMode?: boolean; introductionVideo?: { key: string; title: string; src: string } }) {
  const [active, setActive] = useState(introductionVideo ? -1 : 0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [scenarioChoice, setScenarioChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean[]>(() => Array(module.lessons[0]?.practice.length ?? 0).fill(false));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState(false);
  const autoCompletionAttempted = useRef(new Set<string>());
  const isIntroduction = Boolean(introductionVideo && active === -1);
  const lesson = module.lessons[isIntroduction ? 0 : active];
  const hasCompletionChecks = Boolean(lesson.question || lesson.scenario || lesson.practice.length > 0);
  const ready = !isIntroduction && (!lesson.question || choice === lesson.answer) && (!lesson.scenario || scenarioChoice === lesson.scenario.answer) && (hasCompletionChecks ? checked.length > 0 && checked.every(Boolean) : true);
  const finishedCount = useMemo(() => module.lessons.filter((item) => completed.includes(item.key)).length + Number(Boolean(introductionVideo && completed.includes(introductionVideo.key))), [completed, introductionVideo, module.lessons]);
  const totalItems = module.lessons.length + Number(Boolean(introductionVideo));

  useEffect(() => {
    if (previewMode) { setLoading(false); return; }
    let alive = true;
    fetch("/api/classroom/progress", { cache: "no-store" }).then(async (response) => {
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not load progress");
      if (alive) setCompleted(Array.isArray(payload.completedLessons) ? payload.completedLessons.filter((key: string) => module.lessons.some((item) => item.key === key) || key === introductionVideo?.key) : []);
    }).catch(() => { if (alive) setLoadError(true); }).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [introductionVideo?.key, module.lessons, previewMode]);

  function selectLesson(index: number) {
    setActive(index); setChoice(null); setScenarioChoice(null); setChecked(Array(module.lessons[index]?.practice.length ?? 0).fill(false)); setMessage("");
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

  async function markIntroductionComplete() {
    if (!introductionVideo || completed.includes(introductionVideo.key) || saving) return;
    if (previewMode) { setCompleted((previous) => [...previous, introductionVideo.key]); setMessage("Introduction complete. Preview progress is temporary in this browser."); return; }
    setSaving(true); setMessage("");
    try {
      const response = await fetch("/api/classroom/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonKey: introductionVideo.key }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Introduction progress could not be saved.");
      setCompleted((previous) => previous.includes(introductionVideo.key) ? previous : [...previous, introductionVideo.key]);
      setMessage("Introduction complete. Your progress is saved to your account.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Introduction progress could not be saved. Please try again."); }
    finally { setSaving(false); }
  }

  useEffect(() => {
    if (!hasCompletionChecks || !ready || loading || saving || completed.includes(lesson.key) || autoCompletionAttempted.current.has(lesson.key)) return;
    autoCompletionAttempted.current.add(lesson.key);
    void markComplete();
  }, [active, completed, hasCompletionChecks, lesson.key, loading, ready, saving]);

  return <section className="module-one" aria-label={`Module ${module.number} lessons`}>
    {previewMode && <div className="notice module-one-complete"><strong>Free course preview.</strong> You can work through these lessons without payment. Sign in to save your progress.</div>}
    <aside className="module-one-sidebar">
      <div className="prep-progress-copy"><span>MODULE PROGRESS</span><strong>{finishedCount}/{totalItems} · {Math.round((finishedCount / totalItems) * 100)}%</strong></div>
      <div className="prep-progress-track" role="progressbar" aria-label={`Module ${module.number} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round((finishedCount / totalItems) * 100)}><span style={{ width: `${(finishedCount / totalItems) * 100}%` }} /></div>
      {module.number === "3" && <p className="module-one-time-estimate">Plan for about 32 minutes of guided lesson time. Teacher Vicky’s video, drafting your CVs and recording your introduction take extra time.</p>}
      <ol className="prep-lesson-list">{introductionVideo && <li><button type="button" className={`prep-lesson-link ${isIntroduction ? "is-current" : ""}`} aria-current={isIntroduction ? "step" : undefined} onClick={() => { setActive(-1); setMessage(""); }}><span className={`prep-lesson-number ${completed.includes(introductionVideo.key) ? "is-complete" : ""}`}>{completed.includes(introductionVideo.key) ? "✓" : "▶"}</span><span><strong>{introductionVideo.title}</strong><small>{completed.includes(introductionVideo.key) ? "Complete" : "Watch before the lessons"}</small></span></button></li>}{module.lessons.map((item, index) => <li key={item.key}><button type="button" className={`prep-lesson-link ${active === index ? "is-current" : ""}`} aria-current={active === index ? "step" : undefined} onClick={() => selectLesson(index)}><span className={`prep-lesson-number ${completed.includes(item.key) ? "is-complete" : ""}`}>{completed.includes(item.key) ? "✓" : String(index + 1).padStart(2, "0")}</span><span><strong>{item.title}</strong><small>{item.time}{completed.includes(item.key) ? " · Complete" : ""}</small></span></button></li>)}</ol>
    </aside>
    <div className="module-one-main">
      {isIntroduction && introductionVideo ? <section className="module-one-intro-video" aria-labelledby={`module-${module.number}-intro-heading`}><div className="prep-topline"><span>MODULE {module.number} · BEFORE YOU BEGIN</span><span>Introduction video</span></div><h2 id={`module-${module.number}-intro-heading`}>{introductionVideo.title}</h2><p>Watch the introduction, then work through the lessons in the sidebar. You can pause, replay and adjust the volume whenever you need.</p><video controls playsInline preload="metadata" aria-label={`${introductionVideo.title} for Module ${module.number}`} onEnded={() => { void markIntroductionComplete(); }}><source src={introductionVideo.src} type="video/mp4" />Your browser does not support video playback.</video><div className="module-one-actions"><p className="module-one-save-state" role="status">{loading ? "Loading your saved progress…" : message || (completed.includes(introductionVideo.key) ? "Introduction complete. You can replay it or choose a lesson." : "When you finish watching, this introduction will be marked complete in the sidebar.")}</p><button className="button button-quiet" type="button" onClick={() => selectLesson(0)}>Start the first lesson →</button></div></section> : <>
      <div className="prep-topline"><span>LESSON {String(active + 1).padStart(2, "0")} OF {module.lessons.length}</span><span>{lesson.time}</span></div>
      <h2>{lesson.title}</h2><p className="prep-explanation">{lesson.intro}</p>
      <div className="module-one-deep-dive">{lesson.sections.map((section) => <section className="module-one-content" key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}</section>)}</div>
      {lesson.videos?.length ? <section className="module-platform-videos" aria-label={`${lesson.title} video walkthroughs`}><span className="section-label">WATCH THE PLATFORM WALKTHROUGHS</span><h3>See the controls in action</h3><p>These videos play here on the MyExpert website. The written guide above explains the full teacher workflow; use the videos to see the interface and controls.</p><div className="module-platform-video-grid">{lesson.videos.map((video) => <article className="module-platform-video" key={video.youtubeId}><div className="module-platform-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`} title={video.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><h4>{video.title}</h4><p>{video.description}</p></article>)}</div></section> : null}
      {lesson.image && <figure className="module-one-resources"><Image src={lesson.image.src} alt={lesson.image.alt} width={lesson.image.width} height={lesson.image.height} sizes="(max-width: 760px) 100vw, 760px" style={{ width: "100%", height: "auto" }}/><figcaption>{lesson.image.caption}</figcaption></figure>}
      {lesson.resources?.length ? <div className="module-one-resources"><h3>Helpful links</h3><ul>{lesson.resources.map((resource) => <li key={resource.url}><a href={resource.url} target="_blank" rel="noreferrer">{resource.label} <span aria-hidden="true">↗</span></a></li>)}</ul></div> : null}
      {(lesson.question || lesson.scenario || lesson.practice.length > 0) && <section className="prep-practice">
        {lesson.question && <><span className="section-label">CHECK YOUR UNDERSTANDING</span><h3>{lesson.question}</h3>
          <div className="prep-choices">{(lesson.choices ?? []).map((text, index) => <button type="button" key={text} className={`prep-choice ${choice === index ? "is-selected" : ""} ${choice === index && choice === lesson.answer ? "is-correct" : ""} ${choice === index && choice !== lesson.answer ? "is-incorrect" : ""}`} onClick={() => setChoice(index)} aria-pressed={choice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>
          {choice !== null && <p className={`prep-feedback ${choice === lesson.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.rationale?.[choice]}</p>}
        </>}
        {lesson.scenario && <section className="module-one-scenario"><span className="section-label">PRACTISE A REAL SITUATION</span><h3>{lesson.scenario.prompt}</h3><div className="prep-choices">{lesson.scenario.choices.map((text, index) => <button type="button" key={text} className={`prep-choice ${scenarioChoice === index ? "is-selected" : ""} ${scenarioChoice === index && scenarioChoice === lesson.scenario?.answer ? "is-correct" : ""} ${scenarioChoice === index && scenarioChoice !== lesson.scenario?.answer ? "is-incorrect" : ""}`} onClick={() => setScenarioChoice(index)} aria-pressed={scenarioChoice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>{scenarioChoice !== null && <p className={`prep-feedback ${scenarioChoice === lesson.scenario.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.scenario.feedback[scenarioChoice]}</p>}</section>}
        {lesson.practice.length > 0 && <div className="module-one-checklist"><h4>Put it into practice</h4><p>Complete these short actions. This lesson will be marked complete automatically when you finish.</p>{lesson.practice.map((item, index) => <label key={item}><input type="checkbox" checked={checked[index] ?? false} onChange={(event) => { const next = [...checked]; next[index] = event.target.checked; setChecked(next); setMessage(""); }} /><span>{item}</span></label>)}</div>}
      </section>}
      <div className="module-one-actions"><p className="module-one-save-state" role="status">{loading ? "Loading your saved progress…" : loadError ? "Your lesson is available, but saved progress could not be loaded. Refresh this page to try again." : message || (completed.includes(lesson.key) ? "This lesson is saved as complete." : hasCompletionChecks ? "Complete the lesson checks and practice actions to save your progress." : "After you have finished the written guide and video walkthroughs, mark this lesson complete.")}</p>{!hasCompletionChecks && !completed.includes(lesson.key) && <button className="button button-gold" type="button" disabled={!ready || saving || loading} onClick={markComplete}>{saving ? "Saving…" : "Mark this lesson complete"}</button>}{(loadError || (message && !completed.includes(lesson.key))) && hasCompletionChecks && <button className="button button-gold" type="button" disabled={!ready || saving || loading} onClick={markComplete}>{saving ? "Saving…" : "Retry saving completion"}</button>}</div>
      {finishedCount === totalItems && <div className="notice module-one-complete"><strong>{module.title} complete.</strong> {module.summary} {previewMode ? "This preview progress is temporary." : "Your progress is saved to your account."}</div>}
      <nav className="module-one-nav" aria-label={`Module ${module.number} lesson navigation`}><button type="button" className="button button-quiet" disabled={active === 0} onClick={() => selectLesson(active - 1)}>← Previous lesson</button><button type="button" className="button button-quiet" disabled={active === module.lessons.length - 1} onClick={() => selectLesson(active + 1)}>Next lesson →</button></nav>
      </>}
    </div>
  </section>;
}
