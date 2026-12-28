"use client";

import { useState } from "react";

const lessons = [
  {
    title: "Understand the question",
    focus: "Test strategy",
    time: "10 minutes",
    text: "Start by identifying what the question asks you to do. Notice key words such as best, main idea, closest meaning, or correct form. Then compare every option with the question instead of choosing the first familiar phrase.",
    prompt: "You see a reading question asking for the passage’s main idea. What should you look for first?",
    choices: ["A small detail in the first sentence", "The point that connects most of the passage", "The longest answer option"],
    answer: 1,
    feedback: "A main idea covers the passage as a whole. Details may support it, but they are not the central point.",
  },
  {
    title: "Build clear sentences",
    focus: "Grammar foundations",
    time: "10 minutes",
    text: "A clear English sentence usually has a subject and a verb. Check that the verb agrees with its subject, and look for extra words that make the sentence harder to follow.",
    prompt: "Choose the sentence with the correct verb form.",
    choices: ["She have taught English for two years.", "She has taught English for two years.", "She teaching English for two years."],
    answer: 1,
    feedback: "‘She’ takes ‘has’. The present perfect connects an experience that began in the past with the present.",
  },
  {
    title: "Notice time and meaning",
    focus: "Verb forms",
    time: "10 minutes",
    text: "Time expressions help you choose a verb form. ‘Yesterday’ points to a completed past event; ‘since’ and ‘for’ often describe a period that continues to now.",
    prompt: "Complete the sentence: ‘They ___ the lesson yesterday.’",
    choices: ["finish", "finished", "have finish"],
    answer: 1,
    feedback: "‘Yesterday’ marks a completed time in the past, so ‘finished’ is the appropriate form.",
  },
  {
    title: "Use context clues",
    focus: "Vocabulary",
    time: "10 minutes",
    text: "When a word is unfamiliar, read around it. Contrast words like although and however, examples, and explanations nearby can reveal how the word is being used.",
    prompt: "‘The instructions looked complex; however, the example made them easy to follow.’ What does complex mean here?",
    choices: ["Complicated", "Unimportant", "Very short"],
    answer: 0,
    feedback: "The contrast with ‘easy to follow’ shows that complex means complicated or not simple.",
  },
  {
    title: "Read for the main point",
    focus: "Reading",
    time: "10 minutes",
    text: "Read this short passage once for its general point, then look back for evidence: ‘Mina practised speaking for fifteen minutes each morning. After a month, she felt more confident joining conversations, even when she did not know every word.’",
    prompt: "What helped Mina become more confident?",
    choices: ["Memorising every word in English", "Regular short speaking practice", "Avoiding conversations"],
    answer: 1,
    feedback: "The passage links Mina’s daily speaking practice with greater confidence in conversations.",
  },
  {
    title: "Make a calm test plan",
    focus: "Putting it together",
    time: "10 minutes",
    text: "Read each prompt carefully, answer the questions you understand first, and return to difficult ones if time allows. Use the final moments to check that you answered every part. This class is preparation; the readiness check is the course checkpoint that follows it.",
    prompt: "You are unsure about one question and time is limited. What is a sensible next step?",
    choices: ["Spend all remaining time on it", "Make your best choice, continue, and return if there is time", "Leave the rest of the test blank"],
    answer: 1,
    feedback: "Keep moving through the test and return later if time allows. This helps you give other questions a fair attempt.",
  },
];

export function PreparationClass() {
  const [current, setCurrent] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);
  const lesson = lessons[current];
  const isCorrect = choice === lesson.answer;
  const progress = Math.round((completed.length / lessons.length) * 100);

  function checkAnswer() {
    if (choice === null) return;
    setChecked(true);
    if (choice === lesson.answer && !completed.includes(current)) {
      setCompleted((items) => [...items, current]);
    }
  }

  function goTo(index: number) {
    setCurrent(index);
    setChoice(null);
    setChecked(false);
  }

  return (
    <section className="prep-class" aria-labelledby="prep-title">
      <aside className="prep-sidebar" aria-label="Class lesson list">
        <div className="prep-progress-copy"><span>CLASS PROGRESS</span><strong>{progress}%</strong></div>
        <div className="prep-progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Class progress"><span style={{ width: `${progress}%` }} /></div>
        <ol className="prep-lesson-list">
          {lessons.map((item, index) => (
            <li key={item.title}>
              <button className={index === current ? "prep-lesson-link is-current" : "prep-lesson-link"} onClick={() => goTo(index)} aria-current={index === current ? "step" : undefined}>
                <span className="prep-lesson-number">{completed.includes(index) ? "✓" : String(index + 1).padStart(2, "0")}</span>
                <span><strong>{item.title}</strong><small>{item.time}</small></span>
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <div className="prep-main">
        <div className="prep-topline"><span>{lesson.focus}</span><span>{lesson.time} · Lesson {current + 1} of {lessons.length}</span></div>
        <h2 id="prep-title">{lesson.title}</h2>
        <p className="prep-explanation">{lesson.text}</p>
        <div className="prep-practice">
          <span className="section-label">YOUR TURN</span>
          <h3>{lesson.prompt}</h3>
          <div className="prep-choices" role="group" aria-label="Choose an answer">
            {lesson.choices.map((option, index) => (
              <button key={option} type="button" className={`prep-choice${choice === index ? " is-selected" : ""}${checked && choice === index ? isCorrect ? " is-correct" : " is-incorrect" : ""}`} onClick={() => { setChoice(index); setChecked(false); }} aria-pressed={choice === index}>
                <span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{option}
              </button>
            ))}
          </div>
          {checked && <p className={isCorrect ? "prep-feedback is-correct" : "prep-feedback is-incorrect"} role="status">{isCorrect ? "That’s right. " : "Not quite. Try another answer. "}{isCorrect ? lesson.feedback : ""}</p>}
          <div className="prep-actions">
            <button className="button button-quiet" type="button" onClick={() => goTo(Math.max(0, current - 1))} disabled={current === 0}>Previous lesson</button>
            {checked && isCorrect ? (
              <button className="button button-gold" type="button" onClick={() => goTo(Math.min(lessons.length - 1, current + 1))} disabled={current === lessons.length - 1}>Continue to next lesson <span aria-hidden="true">→</span></button>
            ) : (
              <button className="button button-gold" type="button" onClick={checkAnswer} disabled={choice === null}>Check answer</button>
            )}
          </div>
        </div>
        {completed.length === lessons.length && <div className="notice" role="status"><strong>Preparation class complete.</strong> You have worked through all six practice lessons. The preparation class is optional; continue to the required English checkpoint when your course enrolment is confirmed.<p><a className="button button-gold" href="/readiness-check">Continue to the English checkpoint <span aria-hidden="true">→</span></a></p></div>}
      </div>
    </section>
  );
}
