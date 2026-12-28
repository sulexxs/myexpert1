"use client";

import { useEffect, useMemo, useState } from "react";

const lessons = [
  {
    key: "module-1-teaching-space",
    title: "Create a teaching space",
    time: "8 minutes",
    intro: "A calm, simple background helps learners focus on you. You do not need a special studio: choose a quiet corner, keep the camera at eye level, and remove anything distracting from the frame.",
    question: "Which change is most helpful before an online lesson?",
    choices: ["Put the camera at eye level and clear the background", "Sit with a bright window directly behind you", "Keep moving around so the lesson feels active"],
    answer: 0,
    practice: ["Choose a quiet place where you can teach regularly", "Place your camera so your face is easy to see", "Check what a learner will see behind you"],
  },
  {
    key: "module-1-essential-equipment",
    title: "Choose essential equipment",
    time: "7 minutes",
    intro: "Start with the equipment that makes communication clear: a computer, a working camera, and headphones or a headset with a microphone. Test what you already own before buying anything new.",
    question: "What should you test first when your voice sounds unclear?",
    choices: ["The microphone and headset connection", "The colour of your presentation slides", "The learner's internet connection"],
    answer: 0,
    practice: ["Find the camera and microphone settings on your device", "Test your headset or built-in microphone", "Make sure your device can be charged while teaching"],
  },
  {
    key: "module-1-internet-and-power",
    title: "Plan for internet and power",
    time: "9 minutes",
    intro: "A backup plan reduces stress when a connection or power supply fails. Know how to reconnect, keep your phone data available where possible, and tell learners what you will do if the lesson is interrupted.",
    question: "Your internet drops during class. What is the best first response?",
    choices: ["Use your agreed backup, reconnect, and update the learner", "Leave without telling the learner", "Start a different lesson on another platform without notice"],
    answer: 0,
    practice: ["Identify a possible backup connection", "Keep a charged phone or power bank nearby", "Write a short message you can send if class is interrupted"],
  },
  {
    key: "module-1-light-and-sound",
    title: "Improve light and sound",
    time: "7 minutes",
    intro: "Learners need to see your expressions and hear your words. Face a soft light source, avoid a bright light behind you, and reduce background noise. A short recording can reveal issues you do not notice while teaching.",
    question: "Where should a light source be for a clear video image?",
    choices: ["In front of you or slightly to one side", "Directly behind your head", "Across the room with your face in shadow"],
    answer: 0,
    practice: ["Face a window or lamp without looking directly into it", "Close doors or windows that bring in distracting noise", "Record a short sample and listen back"],
  },
  {
    key: "module-1-ready-to-teach",
    title: "Run your ready-to-teach check",
    time: "6 minutes",
    intro: "Before each lesson, use the same quick routine: open the correct classroom link, check your audio and video, keep lesson materials close, and join a few minutes early. A reliable routine helps you focus on the learner.",
    question: "When is a useful time to check your classroom link and materials?",
    choices: ["Before the learner arrives", "Only after the learner reports a problem", "At the end of the lesson"],
    answer: 0,
    practice: ["Open a meeting or classroom link and check that it works", "Place one lesson resource where you can find it quickly", "Choose a simple pre-class routine you can repeat"],
  },
];

export function ModuleOne({ previewMode = false }: { previewMode?: boolean }) {
  const [active, setActive] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean[]>([false, false, false]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState(false);
  const lesson = lessons[active];
  const ready = choice === lesson.answer && checked.every(Boolean);
  const finishedCount = useMemo(() => lessons.filter((item) => completed.includes(item.key)).length, [completed]);

  useEffect(() => {
    if (previewMode) {
      setLoading(false);
      return;
    }
    let alive = true;
    fetch("/api/classroom/progress", { cache: "no-store" })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Could not load progress");
        if (alive) setCompleted(Array.isArray(payload.completedLessons) ? payload.completedLessons : []);
      })
      .catch(() => { if (alive) setLoadError(true); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [previewMode]);

  function selectLesson(index: number) {
    setActive(index);
    setChoice(null);
    setChecked([false, false, false]);
    setMessage("");
  }

  async function markComplete() {
    if (!ready || saving) return;
    if (previewMode) {
      setCompleted((previous) => previous.includes(lesson.key) ? previous : [...previous, lesson.key]);
      setMessage("Preview only. This lesson progress is not saved to a student account.");
      return;
    }
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/classroom/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonKey: lesson.key }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Progress could not be saved.");
      setCompleted((previous) => previous.includes(lesson.key) ? previous : [...previous, lesson.key]);
      setMessage("Lesson complete. Your progress is saved to your account.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Progress could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return <section className="module-one" aria-label="Module 1 lessons">
    {previewMode && <div className="notice module-one-complete"><strong>Free course preview.</strong> You can work through the lessons without payment. Sign in to save your progress.</div>}
    <aside className="module-one-sidebar">
      <div className="prep-progress-copy"><span>MODULE PROGRESS</span><strong>{finishedCount}/{lessons.length}</strong></div>
      <div className="prep-progress-track" role="progressbar" aria-label="Module 1 progress" aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={finishedCount}><span style={{ width: `${(finishedCount / lessons.length) * 100}%` }} /></div>
      <ol className="prep-lesson-list">{lessons.map((item, index) => <li key={item.key}><button type="button" className={`prep-lesson-link ${active === index ? "is-current" : ""}`} aria-current={active === index ? "step" : undefined} onClick={() => selectLesson(index)}><span className="prep-lesson-number">{completed.includes(item.key) ? "✓" : String(index + 1).padStart(2, "0")}</span><span><strong>{item.title}</strong><small>{item.time}{completed.includes(item.key) ? " · Complete" : ""}</small></span></button></li>)}</ol>
    </aside>
    <div className="module-one-main">
      <div className="prep-topline"><span>LESSON {String(active + 1).padStart(2, "0")} OF {lessons.length}</span><span>{lesson.time}</span></div>
      <h2>{lesson.title}</h2>
      <p className="prep-explanation">{lesson.intro}</p>
      <section className="prep-practice">
        <span className="section-label">CHECK YOUR UNDERSTANDING</span>
        <h3>{lesson.question}</h3>
        <div className="prep-choices">{lesson.choices.map((text, index) => <button type="button" key={text} className={`prep-choice ${choice === index ? "is-selected" : ""} ${choice === index && choice === lesson.answer ? "is-correct" : ""} ${choice === index && choice !== lesson.answer ? "is-incorrect" : ""}`} onClick={() => { setChoice(index); setMessage(""); }} aria-pressed={choice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>
        {choice !== null && <p className={`prep-feedback ${choice === lesson.answer ? "is-correct" : "is-incorrect"}`} role="status">{choice === lesson.answer ? "Correct. You have the right idea." : "Try again. Think about what will make the lesson clear, reliable, and comfortable for the learner."}</p>}
        <div className="module-one-checklist"><h4>Put it into practice</h4><p>Complete these small actions, then save this lesson.</p>{lesson.practice.map((item, index) => <label key={item}><input type="checkbox" checked={checked[index]} onChange={(event) => { const next = [...checked]; next[index] = event.target.checked; setChecked(next); setMessage(""); }} /><span>{item}</span></label>)}</div>
      </section>
      <div className="module-one-actions"><p className="module-one-save-state" role="status">{loading ? "Loading your saved progress…" : loadError ? "Your lesson is available, but saved progress could not be loaded. Refresh this page to try again." : message || (completed.includes(lesson.key) ? "This lesson is saved as complete." : "Choose the correct answer and finish the practice steps to complete this lesson.")}</p><button className="button button-gold" type="button" disabled={!ready || saving || loading} onClick={markComplete}>{saving ? "Saving…" : completed.includes(lesson.key) ? "Save lesson again" : "Mark lesson complete"}</button></div>
      {finishedCount === lessons.length && <div className="notice module-one-complete"><strong>Module 1 complete.</strong> You have completed all five teaching setup lessons. {previewMode ? "This preview progress is temporary." : "Your progress is saved to your account."}</div>}
      <nav className="module-one-nav" aria-label="Lesson navigation"><button type="button" className="button button-quiet" disabled={active === 0} onClick={() => selectLesson(active - 1)}>← Previous lesson</button><button type="button" className="button button-quiet" disabled={active === lessons.length - 1} onClick={() => selectLesson(active + 1)}>Next lesson →</button></nav>
    </div>
  </section>;
}
