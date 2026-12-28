"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const guideSteps = [
  {
    label: "Choose your start",
    title: "Start with a short warm-up, or go straight to the checkpoint.",
    text: "The optional 60-minute English preparation class gives you practice with grammar, vocabulary and reading. When you feel ready, try the 50-question checkpoint. It is part of learning, not an admission decision.",
    action: "Open the preparation class",
    href: "/preparation",
  },
  {
    label: "Learn by doing",
    title: "Six modules take you from preparation to job applications.",
    text: "Build your teaching setup, English foundations, introduction video and ESL CV. Then practise online platforms, deliver demonstration lessons, prepare applications and rehearse interviews. Each module includes explanations, scenarios, feedback and practical steps.",
    action: "Start Module 1",
    href: "/classroom/module-1",
  },
  {
    label: "Keep your place",
    title: "Your preview is open. Sign in only if you want progress saved.",
    text: "All six modules and assignments are open to preview without payment. When you sign in, completed lessons and assignment submissions can be saved to your account. Tutors can review work and leave feedback; final completion rubrics and certificate generation will come later.",
    action: "Go to the classroom",
    href: "/classroom",
  },
];

export function CourseWelcome() {
  const [active, setActive] = useState(0);
  const [narrating, setNarrating] = useState(false);
  const [paused, setPaused] = useState(false);
  const speech = useRef<SpeechSynthesisUtterance | null>(null);
  const speechRun = useRef(0);
  const step = guideSteps[active];

  function stopNarration() {
    speechRun.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    speech.current = null;
    setNarrating(false);
    setPaused(false);
  }

  useEffect(() => () => {
    speechRun.current += 1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function speakStep(index: number, run: number) {
    if (run !== speechRun.current) return;
    if (!("speechSynthesis" in window)) return;
    setActive(index);
    const current = guideSteps[index];
    const utterance = new SpeechSynthesisUtterance(`${current.label}. ${current.title} ${current.text}`);
    const englishVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("en") && voice.localService)
      ?? window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("en"));
    if (englishVoice) utterance.voice = englishVoice;
    utterance.rate = 0.96;
    utterance.pitch = 1;
    utterance.onend = () => {
      if (run !== speechRun.current) return;
      if (index < guideSteps.length - 1) speakStep(index + 1, run);
      else { speech.current = null; setNarrating(false); setPaused(false); }
    };
    utterance.onerror = () => {
      if (run !== speechRun.current) return;
      speech.current = null;
      setNarrating(false);
      setPaused(false);
    };
    speech.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  function toggleNarration() {
    if (!("speechSynthesis" in window)) return;
    if (narrating && paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else if (narrating) {
      window.speechSynthesis.pause();
      setPaused(true);
    } else {
      window.speechSynthesis.cancel();
      const run = speechRun.current + 1;
      speechRun.current = run;
      setNarrating(true);
      setPaused(false);
      speakStep(active, run);
    }
  }

  function move(direction: -1 | 1) {
    stopNarration();
    setActive((current) => Math.min(guideSteps.length - 1, Math.max(0, current + direction)));
  }

  return (
    <section className="course-welcome" aria-label="Welcome guide">
      <div className="course-welcome-heading">
        <span className="section-label">A QUICK WELCOME</span>
        <h2>Here’s how to explore MyExpert.</h2>
        <p>Take this short guide before you begin, or jump straight into a lesson.</p>
      </div>
      <div className="course-welcome-card" aria-live="polite">
        <div className={`course-welcome-visual scene-${active + 1}${narrating && !paused ? " is-speaking" : ""}`} aria-hidden="true">
          <div className="welcome-orbit welcome-orbit-one" />
          <div className="welcome-orbit welcome-orbit-two" />
          <div className="welcome-scene-icon">{active === 0 ? "Aa" : active === 1 ? "✦" : "✓"}</div>
          <div className="welcome-scene-lines"><i /><i /><i /></div>
          <span>MYEXPERT<br />COURSE PREVIEW</span>
        </div>
        <div className="course-welcome-copy">
          <div className="course-welcome-step">STEP {String(active + 1).padStart(2, "0")} / 03 · {step.label.toUpperCase()}</div>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
          <div className="welcome-audio-controls">
            <button type="button" className="button button-gold" onClick={toggleNarration} disabled={!windowSpeechAvailable()}>
              {paused ? "Resume narration" : narrating ? "Pause narration" : windowSpeechAvailable() ? "▶ Play narrated welcome" : "Narration unavailable"}
            </button>
            {narrating && <button type="button" className="button button-quiet" onClick={stopNarration}>■ Stop</button>}
            <span>Animated guide · English voice on your device · captions shown</span>
          </div>
          <Link className="button button-gold" href={step.href}>{step.action} <span aria-hidden="true">→</span></Link>
          <div className="course-welcome-controls">
            <button type="button" className="button button-quiet" onClick={() => move(-1)} disabled={active === 0}>← Previous</button>
            <div className="course-welcome-dots" aria-label={`Step ${active + 1} of ${guideSteps.length}`}>
              {guideSteps.map((item, index) => <button key={item.label} type="button" aria-label={`Show step ${index + 1}: ${item.label}`} aria-current={active === index ? "step" : undefined} className={active === index ? "is-active" : ""} onClick={() => { stopNarration(); setActive(index); }} />)}
            </div>
            <button type="button" className="button button-quiet" onClick={() => move(1)} disabled={active === guideSteps.length - 1}>Next →</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function windowSpeechAvailable() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}
