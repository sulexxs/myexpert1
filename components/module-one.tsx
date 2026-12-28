"use client";

import { useEffect, useMemo, useState } from "react";

type Scenario = { prompt: string; choices: string[]; answer: number; feedback: string[] };
type Lesson = {
  key: string; title: string; time: string; intro: string;
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  question: string; choices: string[]; answer: number; rationale: string[];
  scenario: Scenario; practice: string[];
};

const lessons: Lesson[] = [
  {
    key: "module-1-teaching-space", title: "Create a teaching space", time: "12 minutes",
    intro: "A professional online classroom begins with a space where the learner can hear you, see your face, and focus on the lesson. You do not need a costly studio. You do need a deliberate setup that you can repeat.",
    sections: [
      { heading: "Choose a space you can control", paragraphs: ["Look for the quietest practical corner of your home, office, or shared space. A bedroom corner can work if you arrange it carefully. Tell people nearby when you are teaching and agree on a simple signal so they know not to interrupt.", "Think about what happens during a full lesson, not only what the room looks like for one minute. Can you close the door? Will a neighbour’s generator, traffic, music, or household conversation compete with your voice? Can you sit comfortably for the whole session?"] },
      { heading: "Make the camera view intentional", paragraphs: ["Put the camera close to eye level. If you use a laptop, a stable stack of books can lift it; make sure it cannot slide. Frame your head and shoulders with a little space above your head. Look toward the camera when explaining an important point, and look at the learner’s screen when listening.", "Keep the background simple and tidy. A plain wall, curtain, or neat bookshelf is enough. Remove private documents, family photos you do not want to share, and anything visually distracting. A virtual background can hide clutter, but it may flicker or hide your hands; test it before class instead of relying on it for the first time during a lesson."] },
      { heading: "Set boundaries and protect privacy", paragraphs: ["Use a room or angle that does not expose other people or private household areas. Wear clothing suitable for a professional class. Keep notifications off and close unrelated tabs so a private message does not appear while you share your screen."] },
    ],
    question: "Which setup is most likely to help a learner focus and understand you?",
    choices: ["A quiet place, camera near eye level, clear background, and a tested sound setup", "A bright window behind you, camera far below your face, and television playing nearby", "A decorative background even if your voice is difficult to hear"],
    answer: 0,
    rationale: ["Correct. Clear sound, a visible face, and fewer distractions support communication together.", "A bright light behind you can make your face look dark, and television competes with your voice.", "A beautiful background cannot make up for speech the learner cannot hear clearly."],
    scenario: { prompt: "Your family shares the home and a quiet room is not always available. What is the most professional plan?", choices: ["Choose the quietest repeatable time and corner, tell household members, use a headset, and have a backup location or rescheduling plan", "Wait until the learner complains before doing anything", "Turn the microphone volume to maximum and continue beside the television"], answer: 0, feedback: ["Good. You are reducing the problem and preparing a realistic backup instead of promising perfect silence.", "The teacher is responsible for planning the learning conditions before class.", "Maximum gain amplifies background noise too, and a television still distracts the learner."] },
    practice: ["Choose your regular teaching location and a backup location", "Test the camera framing and remove private or distracting items", "Tell anyone sharing the space when you will be teaching"],
  },
  {
    key: "module-1-essential-equipment", title: "Choose a reliable laptop and equipment", time: "18 minutes",
    intro: "A teaching laptop is a work tool. It must run your classroom platform, keep a video call stable, open lesson materials, and stay usable for the length of a class. The best choice is the reliable computer that fits your budget and passes your real teaching test, not the one with the most impressive advertising.",
    sections: [
      { heading: "Start with the job the laptop must do", paragraphs: ["During a typical online lesson, your computer may run a video meeting, a browser with teaching resources, a document or slide deck, and messaging at the same time. A very old or low-memory machine may freeze when several of these are open. A current, supported operating system and a computer that can update safely matter because classroom apps change over time.", "Before paying for a laptop, check the current requirements of the platform you will actually use. For example, Zoom lists a supported operating system, internet access, microphone/speakers, and a webcam among its desktop requirements. Other platforms can differ, so check the one your school assigns."] },
      { heading: "Use a practical buying checklist", paragraphs: ["For a new or used Windows laptop, a useful starting point for teaching and ordinary multitasking is a modern supported processor, 8 GB of memory, and a solid-state drive (SSD). If your budget allows, 16 GB of memory gives more breathing room when you keep many tabs and apps open. These are practical targets, not a guarantee: the laptop must still be tested with your own platform, operating system, camera, and network.", "An SSD usually makes startup and opening files feel faster than an older mechanical hard drive. Do not buy by processor name alone. Check the exact model, operating-system support, battery condition, charger, keyboard, ports, webcam, microphone, Wi-Fi, and whether the seller allows a proper test. A used business laptop in good condition can be more useful than a new low-end laptop that struggles with calls."] , points: ["Minimum practical target: 8 GB memory and SSD; prefer 16 GB if affordable.", "Confirm the operating system can still receive security and platform updates.", "Test webcam, microphone, speakers/headphones, Wi-Fi, charging, battery, and the classroom app before committing.", "Do not spend first on a gaming graphics card, decorative accessories, or a high-resolution external camera if the basic call is not reliable." ] },
      { heading: "Build the setup in the right order", paragraphs: ["First make the laptop and built-in camera/microphone work. Then add a wired headset or earphones with a microphone if it improves sound. Wired equipment avoids charging another device and is often simpler to troubleshoot. Bluetooth can be convenient, but check its battery and reconnect it before class.", "If the laptop's built-in camera is weak, an external webcam is an optional upgrade. If Wi-Fi is unstable and your router has a suitable port, a network cable may provide a steadier connection. Buy one improvement at a time and test whether it fixes a real problem."] },
      { heading: "A five-minute laptop check", paragraphs: ["Restart the computer, connect its charger, open your meeting platform, join a test call, and check the camera, microphone, speaker or headset, and screen sharing. Open one lesson document while the call is running. If it becomes slow, close unused apps and browser tabs. Save your lesson materials locally as well as online so a temporary connection problem does not make you lose the file."] },
    ],
    question: "You have a limited budget. Which purchase decision is the strongest starting point?",
    choices: ["Choose a supported laptop with an SSD, enough memory for calls and teaching materials, then test its camera, sound, battery, and platform", "Buy the laptop with the brightest gaming lights even though it has an old unsupported system", "Buy an expensive webcam before checking whether the laptop can run a video class"],
    answer: 0,
    rationale: ["Correct. Reliable core performance and a real classroom test matter more than a flashy feature.", "An unsupported system can miss security and app updates, and decorative lights do not improve teaching.", "An external webcam cannot solve a laptop that freezes or cannot run the class platform."],
    scenario: { prompt: "A seller offers you a used laptop at a good price. What should you do before paying?", choices: ["Check the exact model and OS support; test a video call, camera, mic, Wi-Fi, charger, ports, and battery; ask about faults and return terms", "Accept the seller's statement that it is fast without testing it", "Check only that the screen turns on"], answer: 0, feedback: ["Exactly. A real test checks the parts you will depend on, and clear return terms reduce purchase risk.", "The seller may not use the laptop for live teaching; verify it yourself.", "A lit screen does not tell you whether calls, Wi-Fi, audio, battery, or updates work."] },
    practice: ["Write down the laptop model and operating system you currently use", "Run a test call with your camera and microphone; open a lesson file during the call", "List only the upgrades that solve a real problem in your current setup"],
  },
  {
    key: "module-1-internet-and-power", title: "Plan internet and power backups in Nigeria", time: "20 minutes",
    intro: "An online teacher cannot control every outage, but can prepare so one failure does not automatically end a class. Your plan should cover the signal at your actual teaching location, data, power, a second connection, communication with learners, and what you do if both your primary and backup fail.",
    sections: [
      { heading: "Test the network where you will teach", paragraphs: ["Mobile coverage is local. A network that works well in another neighbourhood, at a friend’s house, or outdoors may perform differently inside your room. Test at the exact place you plan to teach, at the hours you expect to teach, with the doors and windows in their normal position. Do a full practice call, not only a speed-test screenshot: listen for broken audio, watch for frozen video, and see whether the connection stays usable for a whole session.", "The academy readiness standard is to test MTN, Airtel, and Glo at your teaching location and keep a working data option for each carrier that gives usable service there. Do not arrive at a live class having never checked the other networks. Coverage varies by address, building, and time, so if one carrier has no usable signal where you teach, record that result and arrange another proven backup, such as tested fixed broadband or a different teaching location. A SIM card you have not tested is not a backup, and no provider name by itself guarantees a reliable class."] },
      { heading: "Make the backup genuinely independent", paragraphs: ["A second SIM in the same phone is useful only if that carrier has service and data where you are. Two SIMs from the same provider may share the same local network problem. A phone hotspot can help your laptop, but it still depends on that phone’s carrier, battery, signal, and data. A separate router can also fail if it uses the same carrier or loses power.", "Choose a primary connection and a backup that is likely to survive the same problem. For example, your primary could be home broadband and the backup a charged phone hotspot on a tested mobile carrier. If your primary is mobile data, a second tested carrier is a more meaningful backup than another SIM on the same network. Keep the backup device charged and know how to switch before a live class."] },
      { heading: "Manage data and call quality", paragraphs: ["Video uses more data than audio. Do not assume a small data bundle will last through several video classes. Check your provider’s current plan details and watch your own usage during a timed practice call; actual use varies with the platform, video quality, and screen sharing. Set data alerts if available. Download lesson files in advance, pause cloud backups and large downloads during class, close streaming apps, and ask other household members to avoid heavy downloads while you teach.", "If the connection becomes weak, follow the class policy: tell the learner, try the tested backup, and if appropriate turn off your camera while keeping audio clear. Do not silently disappear or keep repeating a broken explanation. If neither connection works, send the agreed short message and arrange the next step." ] },
      { heading: "Plan for electricity too", paragraphs: ["A charged phone hotspot is not enough if the laptop loses power. Charge the laptop and phone before class. Know how long your laptop battery lasts during a video call, keep its charger within reach, and identify a safe place to continue if power fails. A power bank may support a phone or router if the device is compatible; it does not automatically power every laptop. Confirm connector and power requirements before buying equipment.", "Write a simple outage sequence: 1) notify the learner if possible; 2) switch to the tested connection or backup power; 3) rejoin the same class link; 4) confirm audio and lesson point; 5) if you cannot resume promptly, message the learner and follow the rescheduling policy."] },
    ],
    question: "What makes a network backup useful for a live class?",
    choices: ["It has been tested at your teaching location, has working data, and can be switched on quickly", "It is a SIM card you have never tested because its network is popular", "It is another SIM from the same carrier in the same phone, with no data plan"],
    answer: 0,
    rationale: ["Correct. A backup must work at your location, have data, and be ready to use when you need it.", "Popularity elsewhere does not prove usable coverage in your room. Test it before relying on it.", "Without data it cannot carry the class, and the same carrier may share the same local outage."],
    scenario: { prompt: "Your home Wi-Fi drops during a lesson. Your phone has a tested Airtel data bundle, and your laptop is charged. What do you do?", choices: ["Briefly tell the learner, switch the laptop to the phone hotspot, rejoin the same class, and confirm they can hear you", "Keep talking while the learner cannot hear, then blame the learner's network", "End the class without a message"], answer: 0, feedback: ["Good recovery. You communicated, used a tested independent option, and checked that learning resumed.", "First diagnose your own connection and communicate calmly; do not assume the learner caused it.", "A brief update and next-step message are part of professional teaching." ] },
    practice: ["Test MTN, Airtel, and Glo at your teaching location and record the result and time for each", "Choose a primary connection and a genuinely tested backup; confirm each has data", "Write your outage message and rehearse switching to the backup", "Check laptop and phone charge, charger access, and your power-failure plan"],
  },
  {
    key: "module-1-light-and-sound", title: "Improve light and sound", time: "12 minutes",
    intro: "A learner should not have to struggle to see your face or decode your voice. Good light and clean sound make facial expressions, pronunciation modelling, and instructions easier to follow. You can improve both with placement and testing before buying equipment.",
    sections: [
      { heading: "Light your face from the front", paragraphs: ["The simplest starting point is to face a window or a lamp placed slightly in front of you. A bright window behind your head can turn you into a dark silhouette. If daylight changes during the lesson, check whether the room becomes too dim or too bright. Avoid looking straight into a harsh bulb; soften it or place it to one side.", "Sit at a comfortable distance from the camera and keep your face inside the frame. If you wear glasses, adjust the screen or light angle to reduce glare. You do not need studio lights; consistency and visibility come first."] },
      { heading: "Make speech easy to hear", paragraphs: ["Place the microphone near your mouth but not directly in front of your breath. A wired headset can reduce echo because your voice is captured close to you and the learner’s sound is kept out of the microphone. Speak at a natural pace, finish word endings, and pause after a key instruction so the learner has time to respond.", "Close avoidable sources of noise. Fans, generators, traffic, and other people may still be audible, so listen to a short recording with headphones before class. If the sound is poor, move the microphone closer, change rooms or time, or try a headset before increasing microphone volume. High volume can amplify background noise as well as your voice."] },
      { heading: "Use a two-minute test", paragraphs: ["Record yourself explaining one instruction and reading a short sentence. Listen once for clarity and once for background noise. Ask: Can I see my face? Can I hear every word? Is there an echo? Is my voice too quiet or distorted? Make one adjustment, record again, and compare. This small habit helps you improve based on evidence rather than guessing."] },
    ],
    question: "Where should your main light source usually be?",
    choices: ["In front of you or slightly to one side, so your face is visible", "Directly behind your head", "Far behind you while your face remains in shadow"], answer: 0,
    rationale: ["Correct. Front or side-front light makes facial expressions easier to see.", "A bright source behind you can make the camera darken your face.", "The learner needs to see your expression; distant backlighting does not help that."],
    scenario: { prompt: "A learner says your voice echoes. What is a good first response?", choices: ["Check whether speakers are feeding back into the microphone, use a headset, and make a short test recording", "Speak much louder while keeping the same setup", "Ignore it because your own voice sounds fine to you"], answer: 0, feedback: ["Right. Echo often comes from sound looping from speakers into the microphone; a headset and test can confirm the fix.", "Speaking louder may make feedback and distortion worse.", "You hear your own room differently from the learner; treat their report as useful evidence."] },
    practice: ["Position a window or lamp in front of you and check the camera preview", "Record and listen to a short teaching instruction", "Change one sound or lighting issue and record again to compare"],
  },
  {
    key: "module-1-ready-to-teach", title: "Run your ready-to-teach routine", time: "12 minutes",
    intro: "A repeatable pre-class routine prevents small problems from taking over the lesson. Professional readiness is not about owning perfect equipment; it is about checking the essentials early, keeping materials organised, and knowing what to do when something fails.",
    sections: [
      { heading: "Prepare before the learner joins", paragraphs: ["Open the correct class link early enough to correct a problem. Check the learner’s name and lesson goal, open the material you plan to use, and close unrelated windows. Keep a copy of essential files on the device in case the internet slows. Put water nearby and silence notifications.", "Check that the camera, microphone, speakers or headset, internet, and power are ready. Confirm that the right microphone is selected in the app; connecting a headset does not guarantee the app switched to it. Check your frame and light. If you need to share a screen, open the correct document first and close private tabs."] },
      { heading: "Use a calm recovery script", paragraphs: ["If a technical problem happens, keep your message short and clear: ‘I’m having a connection problem. I’m switching to my backup now; please stay on this link.’ When you return, confirm the learner can hear you and repeat the last important instruction. If you cannot resume, explain the next step and follow the agreed rescheduling process.", "Do not promise a technical setup will never fail. Show professionalism by preparing, communicating honestly, and protecting the learner’s time."] },
      { heading: "Keep a simple readiness record", paragraphs: ["After each practice class, note what worked, what failed, and what you changed. Record which connection worked, whether the battery lasted, and whether your sound was clear. This turns experience into a better plan and helps you decide whether an upgrade is worth its cost."] },
    ],
    question: "When should you check your class link, equipment, and lesson materials?",
    choices: ["Before the learner arrives, with enough time to fix a problem", "Only after the learner reports a problem", "At the end of the lesson"], answer: 0,
    rationale: ["Correct. Early checks protect class time and give you room to switch to a backup.", "The teacher should check their own setup before class rather than waiting for the learner to diagnose it.", "A check after the lesson cannot prevent the current lesson from being disrupted."],
    scenario: { prompt: "You join early and discover the selected microphone is the laptop mic, not your headset. What is the right move?", choices: ["Select the headset microphone, make a short test, and confirm the sound before admitting the learner", "Assume the app selected the headset because it is plugged in", "Wait until halfway through the lesson to ask whether you sound clear"], answer: 0, feedback: ["Exactly. Device settings can differ by app; testing confirms the actual input before class begins.", "A connected device may not be the active input. Check the app’s settings.", "A quick pre-class test avoids wasting learner time and prevents unclear teaching." ] },
    practice: ["Create a repeatable pre-class checklist and keep it beside your workspace", "Prepare one short recovery message for internet or power interruptions", "After your next practice call, record one thing to keep and one thing to improve"],
  },
];

export function ModuleOne({ previewMode = false }: { previewMode?: boolean }) {
  const [active, setActive] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [scenarioChoice, setScenarioChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState(false);
  const lesson = lessons[active];
  const ready = choice === lesson.answer && scenarioChoice === lesson.scenario.answer && checked.slice(0, lesson.practice.length).every(Boolean);
  const finishedCount = useMemo(() => lessons.filter((item) => completed.includes(item.key)).length, [completed]);

  useEffect(() => {
    if (previewMode) { setLoading(false); return; }
    let alive = true;
    fetch("/api/classroom/progress", { cache: "no-store" })
      .then(async (response) => { const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "Could not load progress"); if (alive) setCompleted(Array.isArray(payload.completedLessons) ? payload.completedLessons : []); })
      .catch(() => { if (alive) setLoadError(true); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [previewMode]);

  function selectLesson(index: number) {
    setActive(index); setChoice(null); setScenarioChoice(null); setChecked([false, false, false, false]); setMessage("");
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
      <div className="module-one-deep-dive">{lesson.sections.map((section) => <section className="module-one-content" key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}</section>)}</div>
      <section className="prep-practice">
        <span className="section-label">CHECK YOUR UNDERSTANDING</span><h3>{lesson.question}</h3>
        <div className="prep-choices">{lesson.choices.map((text, index) => <button type="button" key={text} className={`prep-choice ${choice === index ? "is-selected" : ""} ${choice === index && choice === lesson.answer ? "is-correct" : ""} ${choice === index && choice !== lesson.answer ? "is-incorrect" : ""}`} onClick={() => { setChoice(index); setMessage(""); }} aria-pressed={choice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>
        {choice !== null && <p className={`prep-feedback ${choice === lesson.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.rationale[choice]}</p>}
        <section className="module-one-scenario"><span className="section-label">PRACTISE A REAL SITUATION</span><h3>{lesson.scenario.prompt}</h3><div className="prep-choices">{lesson.scenario.choices.map((text, index) => <button type="button" key={text} className={`prep-choice ${scenarioChoice === index ? "is-selected" : ""} ${scenarioChoice === index && scenarioChoice === lesson.scenario.answer ? "is-correct" : ""} ${scenarioChoice === index && scenarioChoice !== lesson.scenario.answer ? "is-incorrect" : ""}`} onClick={() => { setScenarioChoice(index); setMessage(""); }} aria-pressed={scenarioChoice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>{scenarioChoice !== null && <p className={`prep-feedback ${scenarioChoice === lesson.scenario.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.scenario.feedback[scenarioChoice]}</p>}</section>
        <div className="module-one-checklist"><h4>Your action plan</h4><p>Complete these real actions. You can return to the lesson if you need a reminder.</p>{lesson.practice.map((item, index) => <label key={item}><input type="checkbox" checked={checked[index]} onChange={(event) => { const next = [...checked]; next[index] = event.target.checked; setChecked(next); setMessage(""); }} /><span>{item}</span></label>)}</div>
      </section>
      <div className="module-one-actions"><p className="module-one-save-state" role="status">{loading ? "Loading your saved progress…" : loadError ? "Your lesson is available, but saved progress could not be loaded. Refresh this page to try again." : message || (completed.includes(lesson.key) ? "This lesson is saved as complete." : "Answer both questions and complete the action plan to mark this lesson complete.")}</p><button className="button button-gold" type="button" disabled={!ready || saving || loading} onClick={markComplete}>{saving ? "Saving…" : completed.includes(lesson.key) ? "Save lesson again" : "Mark lesson complete"}</button></div>
      {finishedCount === lessons.length && <div className="notice module-one-complete"><strong>Module 1 complete.</strong> You have completed all five teaching setup lessons. {previewMode ? "This preview progress is temporary." : "Your progress is saved to your account."}</div>}
      <nav className="module-one-nav" aria-label="Lesson navigation"><button type="button" className="button button-quiet" disabled={active === 0} onClick={() => selectLesson(active - 1)}>← Previous lesson</button><button type="button" className="button button-quiet" disabled={active === lessons.length - 1} onClick={() => selectLesson(active + 1)}>Next lesson →</button></nav>
    </div>
  </section>;
}
