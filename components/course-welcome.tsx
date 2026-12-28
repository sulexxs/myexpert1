"use client";

import { useState } from "react";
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
    title: "Module 1 is made of short lessons and practical steps.",
    text: "Each lesson gives you a clear explanation, a quick question and a small activity to try in your own teaching setup. You can move between lessons at your own pace.",
    action: "Start Module 1",
    href: "/classroom/module-1",
  },
  {
    label: "Keep your place",
    title: "Your preview is open. Sign in only if you want progress saved.",
    text: "You can read and try the available materials without payment. When you sign in, completed Module 1 lessons and checkpoint results can be saved to your account. The remaining module lessons are still being developed.",
    action: "Go to the classroom",
    href: "/classroom",
  },
];

export function CourseWelcome() {
  const [active, setActive] = useState(0);
  const step = guideSteps[active];

  function move(direction: -1 | 1) {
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
        <div className="course-welcome-visual">
          <img src="/images/hero.jpg" alt="" />
          <span>MYEXPERT<br />COURSE PREVIEW</span>
        </div>
        <div className="course-welcome-copy">
          <div className="course-welcome-step">STEP {String(active + 1).padStart(2, "0")} / 03 · {step.label.toUpperCase()}</div>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
          <Link className="button button-gold" href={step.href}>{step.action} <span aria-hidden="true">→</span></Link>
          <div className="course-welcome-controls">
            <button type="button" className="button button-quiet" onClick={() => move(-1)} disabled={active === 0}>← Previous</button>
            <div className="course-welcome-dots" aria-label={`Step ${active + 1} of ${guideSteps.length}`}>
              {guideSteps.map((item, index) => <button key={item.label} type="button" aria-label={`Show step ${index + 1}: ${item.label}`} aria-current={active === index ? "step" : undefined} className={active === index ? "is-active" : ""} onClick={() => setActive(index)} />)}
            </div>
            <button type="button" className="button button-quiet" onClick={() => move(1)} disabled={active === guideSteps.length - 1}>Next →</button>
          </div>
        </div>
      </div>
    </section>
  );
}
