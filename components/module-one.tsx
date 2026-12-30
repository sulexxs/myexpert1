"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Scenario = { prompt: string; choices: string[]; answer: number; feedback: string[] };
type Lesson = {
  key: string; title: string; time: string; intro: string; videoPending?: boolean; reflectionPrompts?: string[];
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  video?: { id: string; title: string };
  question: string; choices: string[]; answer: number; rationale: string[];
  scenario: Scenario; practice: string[];
};

const lessons: Lesson[] = [
  {
    key: "module-1-teaching-space", title: "Create a teaching space", time: "5 minutes",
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
    key: "module-1-essential-equipment", title: "Choose a reliable laptop and equipment", time: "10 minutes",
    intro: "A teaching laptop is a work tool. It must run your classroom platform, keep a video call stable, open lesson materials, and stay usable for the length of a class. The best choice is the reliable computer that fits your budget and passes your real teaching test, not the one with the most impressive advertising.",
    sections: [
      { heading: "Start with the job the laptop must do", paragraphs: ["During a typical online lesson, your computer may run a video meeting, a browser with teaching resources, a document or slide deck, and messaging at the same time. A very old or low-memory machine may freeze when several of these are open. A current, supported operating system and a computer that can update safely matter because classroom apps change over time.", "Before paying for a laptop, check the current requirements of the platform you will actually use. For example, Zoom lists a supported operating system, internet access, microphone/speakers, and a webcam among its desktop requirements. Other platforms can differ, so check the one your school assigns."] },
      { heading: "Use a practical buying checklist", paragraphs: ["For a new or used Windows laptop, a useful starting point for teaching and ordinary multitasking is a modern supported processor, 8 GB of memory, and a solid-state drive (SSD). If your budget allows, 16 GB of memory gives more breathing room when you keep many tabs and apps open. These are practical targets, not a guarantee: the laptop must still be tested with your own platform, operating system, camera, and network.", "An SSD usually makes startup and opening files feel faster than an older mechanical hard drive. Do not buy by processor name alone. Check the exact model, operating-system support, battery condition, charger, keyboard, ports, webcam, microphone, Wi-Fi, and whether the seller allows a proper test. A used business laptop in good condition can be more useful than a new low-end laptop that struggles with calls."] , points: ["Minimum practical target: 8 GB memory and SSD; prefer 16 GB if affordable.", "Confirm the operating system can still receive security and platform updates.", "Test webcam, microphone, speakers/headphones, Wi-Fi, charging, battery, and the classroom app before committing.", "Do not spend first on a gaming graphics card, decorative accessories, or a high-resolution external camera if the basic call is not reliable." ] },
      { heading: "Turn the lesson needs into a laptop checklist", paragraphs: ["Use these as practical starting specifications from this lesson, then check the current requirements of the teaching platform and the exact model before you buy. A specification on a product page does not replace a real video-call test."], points: ["Processor: Intel Core i3, 10th generation or newer, or AMD Ryzen 3 with four cores.", "Memory: 8 GB RAM; more can help if you regularly keep several apps open.", "Storage: 256 GB SSD.", "Screen: 14 or 15.6 inches, Full HD.", "System: Windows 11 that can run the classroom apps you need; avoid a device that remains restricted to S mode if your required apps cannot be installed.", "Connectivity: Wi-Fi 5 or newer, Bluetooth, USB, headphone jack and HDMI.", "Video and sound: at least a 720p webcam, working microphone and speakers or headset.", "Power: check battery health and aim for about six hours of ordinary use; keep the charger nearby during long classes."] },
      { heading: "Build the setup in the right order", paragraphs: ["First make the laptop and built-in camera/microphone work. Then add a wired headset or earphones with a microphone if it improves sound. Wired equipment avoids charging another device and is often simpler to troubleshoot. Bluetooth can be convenient, but check its battery and reconnect it before class.", "If the laptop's built-in camera is weak, an external webcam is an optional upgrade. If Wi-Fi is unstable and your router has a suitable port, a network cable may provide a steadier connection. Buy one improvement at a time and test whether it fixes a real problem."] },
      { heading: "A five-minute laptop check", paragraphs: ["Restart the computer, connect its charger, open your meeting platform, join a test call, and check the camera, microphone, speaker or headset, and screen sharing. Open one lesson document while the call is running. If it becomes slow, close unused apps and browser tabs. Save your lesson materials locally as well as online so a temporary connection problem does not make you lose the file."] },
    ],
    question: "Which laptop is the closest match to the practical starting checklist in this lesson?",
    choices: ["A supported Windows 11 laptop with a 10th-generation-or-newer Core i3 or four-core Ryzen 3, 8 GB RAM, 256 GB SSD, and tested webcam, sound and Wi-Fi", "A laptop with 4 GB RAM and a mechanical hard drive because the screen is large", "A laptop chosen only by brand name, without checking its model, battery or classroom app"],
    answer: 0,
    rationale: ["Correct. It matches the lesson's baseline and still needs a real platform, camera, audio, battery and connection test.", "A large screen does not make up for too little memory or slow storage during a video call.", "The exact model and condition matter more than the brand name; test the tools you will use."],
    scenario: { prompt: "A seller offers you a used laptop at a good price. What should you do before paying?", choices: ["Check the exact model and Windows support, compare it with the lesson checklist, test a video call and ask about faults and return terms", "Accept the seller's statement that it is fast without testing it", "Check only that the screen turns on"], answer: 0, feedback: ["Exactly. Compare the real specifications, then test the camera, mic, Wi-Fi, battery, ports and teaching platform.", "The seller may not use the laptop for live teaching; verify it yourself.", "A lit screen does not tell you whether calls, Wi-Fi, audio, battery or updates work."] },
    practice: ["Write down the laptop model and operating system you currently use", "Run a test call with your camera and microphone; open a lesson file during the call", "List only the upgrades that solve a real problem in your current setup"],
    video: { id: "q6K-CMN_vj8", title: "Laptop guidance for online classes in Nigeria" },
  },
  {
    key: "module-1-internet-and-power", title: "Plan internet and power backups in Nigeria", time: "12 minutes",
    intro: "An online teacher cannot control every outage, but can prepare so one failure does not automatically end a class. Your plan should cover the signal at your actual teaching location, data, power, a second connection, communication with learners, and what you do if both your primary and backup fail.",
    sections: [
      { heading: "Test the network where you will teach", paragraphs: ["Mobile coverage is local. A network that works well in another neighbourhood, at a friend’s house, or outdoors may perform differently inside your room. Test at the exact place you plan to teach, at the hours you expect to teach, with the doors and windows in their normal position. Do a full practice call, not only a speed-test screenshot: listen for broken audio, watch for frozen video, and see whether the connection stays usable for a whole session.", "The academy readiness standard is to test MTN, Airtel, and Glo at your teaching location and keep a working data option for each carrier that gives usable service there. Do not arrive at a live class having never checked the other networks. Coverage varies by address, building, and time, so if one carrier has no usable signal where you teach, record that result and arrange another proven backup, such as tested fixed broadband or a different teaching location. A SIM card you have not tested is not a backup, and no provider name by itself guarantees a reliable class."] },
      { heading: "Make the backup genuinely independent", paragraphs: ["A second SIM in the same phone is useful only if that carrier has service and data where you are. Two SIMs from the same provider may share the same local network problem. A phone hotspot can help your laptop, but it still depends on that phone’s carrier, battery, signal, and data. A separate router can also fail if it uses the same carrier or loses power.", "Choose a primary connection and a backup that is likely to survive the same problem. For example, your primary could be home broadband and the backup a charged phone hotspot on a tested mobile carrier. If your primary is mobile data, a second tested carrier is a more meaningful backup than another SIM on the same network. Keep the backup device charged and know how to switch before a live class."] },
      { heading: "Check how phone calls affect your connection", paragraphs: ["If you teach through a phone hotspot, test what happens to the data connection when the phone receives a call. The result can depend on the phone, settings, SIM and carrier. Before class, silence non-urgent calls or use a separate device for calls when practical, while keeping a safe way to receive genuinely urgent contact. Do not assume the hotspot will remain stable until you have tested it during a practice call."] },
      { heading: "Manage data and call quality", paragraphs: ["Video uses more data than audio. Do not assume a small data bundle will last through several video classes. Check your provider’s current plan details and watch your own usage during a timed practice call; actual use varies with the platform, video quality, and screen sharing. Set data alerts if available. Download lesson files in advance, pause cloud backups and large downloads during class, close streaming apps, and ask other household members to avoid heavy downloads while you teach.", "If the connection becomes weak, follow the class policy: tell the learner, try the tested backup, and if appropriate turn off your camera while keeping audio clear. Do not silently disappear or keep repeating a broken explanation. If neither connection works, send the agreed short message and arrange the next step." ] },
      { heading: "Plan for electricity too", paragraphs: ["A charged phone hotspot is not enough if the laptop loses power. Charge the laptop and phone before class. Know how long your laptop battery lasts during a video call, keep its charger within reach, and identify a safe place to continue if power fails. A power bank may support a phone or router if the device is compatible; it does not automatically power every laptop. Confirm connector and power requirements before buying equipment.", "Write a simple outage sequence: 1) notify the learner if possible; 2) switch to the tested connection or backup power; 3) rejoin the same class link; 4) confirm audio and lesson point; 5) if you cannot resume promptly, message the learner and follow the rescheduling policy."] },
    ],
    question: "Which connection plan best prepares a Nigerian teacher for a live online class?",
    choices: ["Test MTN, Airtel and Glo at the teaching location, record which work, then keep a tested primary and independent backup with data", "Assume all three networks work equally well everywhere and test none of them", "Keep an untested SIM with no data and rely on it if the main connection fails"],
    answer: 0,
    rationale: ["Correct. Test all three locally, then make a realistic plan from the carriers and other connections that actually work for you.", "Coverage changes by location, building and time. Test where and when you expect to teach.", "A backup needs working coverage, data and a quick switching plan."],
    scenario: { prompt: "Your phone is providing the laptop's hotspot and an incoming call interrupts a practice lesson. What should you do before relying on this setup?", choices: ["Test call behaviour on that phone and carrier, silence non-urgent calls during class where practical, and prepare a separate tested backup", "Assume every future call will leave the hotspot unchanged", "Ignore the issue and wait for a real learner to report it"], answer: 0, feedback: ["Good. You tested the actual setup and prepared a backup while keeping an appropriate way to handle urgent contact.", "Call behaviour can vary by device, settings and carrier; verify instead of assuming.", "A practice call is the right time to find and fix interruptions before teaching." ] },
    practice: ["Test MTN, Airtel, and Glo at your teaching location and record the result and time for each", "Choose a primary connection and a genuinely tested backup; confirm each has data", "Write your outage message and rehearse switching to the backup", "Check laptop and phone charge, charger access, and your power-failure plan"],
  },
  {
    key: "module-1-light-and-sound", title: "Improve light and sound", time: "6 minutes",
    intro: "A learner should not have to struggle to see your face or decode your voice. Good light and clean sound make facial expressions, pronunciation modelling, and instructions easier to follow. You can improve both with placement and testing before buying equipment.",
    sections: [
      { heading: "Light your face from the front", paragraphs: ["The simplest starting point is to face a window or a lamp placed slightly in front of you. A bright window behind your head can turn you into a dark silhouette. If daylight changes during the lesson, check whether the room becomes too dim or too bright. Avoid looking straight into a harsh bulb; soften it or place it to one side.", "Sit at a comfortable distance from the camera and keep your face inside the frame. If you wear glasses, adjust the screen or light angle to reduce glare. You do not need studio lights; consistency and visibility come first."] },
      { heading: "Make speech easy to hear", paragraphs: ["Place the microphone near your mouth but not directly in front of your breath. A wired headset can reduce echo because your voice is captured close to you and the learner’s sound is kept out of the microphone. Speak at a natural pace, finish word endings, and pause after a key instruction so the learner has time to respond.", "Close avoidable sources of noise. Fans, generators, traffic, and other people may still be audible, so listen to a short recording with headphones before class. If the sound is poor, move the microphone closer, change rooms or time, or try a headset before increasing microphone volume. High volume can amplify background noise as well as your voice."] },
      { heading: "Choose a headset for the problem you need to solve", paragraphs: ["Noise-cancelling headphones can reduce the background noise you hear, which may help you focus. That does not automatically mean the learner will hear a cleaner microphone signal. Check whether the headset also has microphone noise reduction, then record a short sample and listen to it as a learner would. Compare the built-in mic and headset mic before spending more. A comfortable wired headset can be a practical starting point; wireless models also need a charged battery and a reliable connection."] },
      { heading: "Use a two-minute test", paragraphs: ["Record yourself explaining one instruction and reading a short sentence. Listen once for clarity and once for background noise. Ask: Can I see my face? Can I hear every word? Is there an echo? Is my voice too quiet or distorted? Make one adjustment, record again, and compare. This small habit helps you improve based on evidence rather than guessing."] },
    ],
    question: "What should you check when choosing a noise-cancelling headset for teaching?",
    choices: ["Whether it improves the sound the learner hears from my microphone, then confirm with a recording", "Only whether it makes the room sound quiet to me", "Whether it is expensive, without testing its microphone"], answer: 0,
    rationale: ["Correct. Headphone noise cancellation and microphone noise reduction are different; test the sound that reaches the learner.", "Noise reduction for your ears does not guarantee a clean microphone signal for the learner.", "Price alone does not show whether the microphone works well in your room."],
    scenario: { prompt: "A generator is audible in your test recording. What is a sensible first response?", choices: ["Try a quieter time or position, move the mic closer, test a headset mic, and record again", "Turn the microphone gain all the way up", "Buy a headset labelled noise-cancelling without testing its microphone"], answer: 0, feedback: ["Good. You are comparing practical changes and checking the result in a new recording.", "High gain can make background noise louder along with your voice.", "The label may describe what you hear in the headphones, not how well the microphone removes noise."] },
    practice: ["Position a window or lamp in front of you and check the camera preview", "Record and listen to a short teaching instruction", "Change one sound or lighting issue and record again to compare"],
  },
  {
    key: "module-1-ready-to-teach", title: "Run your ready-to-teach routine", time: "5 minutes",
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
  {
    key: "module-1-teacher-vicky", title: "Practical experience with Teacher Vicky", time: "8 minutes + video",
    intro: "Meet Teacher Vicky, an ESL teacher with ten years of experience. In the video session, she shares practical lessons from her teaching journey and shows how she prepares for real online classes in a Nigerian home setting.",
    videoPending: true,
    sections: [
      { heading: "Creating a teaching space", paragraphs: ["Listen for how Teacher Vicky chooses the place where she teaches. Notice what she does about noise, interruptions, camera position, and the people who share her surroundings. Her example is a starting point: compare it with your own home or workplace and identify what you can control.", "A practical setup does not need to look like a studio. It needs to help learners see and hear the teacher, protect privacy, and stay usable through a full lesson. Notice which changes cost nothing and which, if any, require a small purchase."] },
      { heading: "Handling power outages", paragraphs: ["Pay attention to the steps Teacher Vicky takes when electricity fails. Consider what remains powered, how she keeps her laptop or phone ready, and how she decides whether to continue, move, or reschedule. A backup is only useful when it has been charged and tested before class.", "Compare her approach with your own outage plan. Think through the order: inform the learner, switch to safe and tested backup power if available, rejoin the class, check sound, and communicate clearly if you cannot resume."] },
      { heading: "Staying connected", paragraphs: ["Notice how Teacher Vicky prepares her internet connection and responds when it becomes unreliable. A carrier that works in one neighbourhood may not work inside another building, so test your connection at your own teaching location and at the times you expect to teach.", "Use her experience to think through your own primary connection, an independent tested backup, available data, and a short message for the learner. Do not treat an untested SIM or an uncharged hotspot as a dependable plan."] },
    ],
    question: "What is the best way to learn from Teacher Vicky’s experience?",
    choices: ["Copy every detail of her setup without checking whether it works in your home", "Identify one practical idea from her teaching space, power plan, and internet plan, then test what fits your situation", "Assume a decade of experience means outages and connection problems never happen"],
    answer: 1,
    rationale: ["Your space, power options, and network coverage may be different. Test before relying on a change.", "Correct. Use her experience as a guide, then adapt and test each idea in your own teaching conditions.", "Experienced teachers still face technical problems; preparation helps them respond professionally."],
    scenario: { prompt: "During the session, Teacher Vicky describes an internet backup you have not tried. What should you do before using it with a learner?", choices: ["Wait until a live class fails, then find out whether it works", "Assume it works because it is the same network used by someone in another area", "Test it from your teaching location during a practice call and confirm it has working data"], answer: 2, feedback: ["Testing during a real class puts the learner’s time at risk and may leave you without a backup.", "Coverage can change by address, building, and time; test where you will teach.", "Exactly. A practice call checks coverage, data, device setup, and switching time before a learner depends on it." ] },
    practice: [],
  },
];

// Keep every lesson answer and its explanation paired while distributing correct
// answers across A, B, and C instead of making the first option predictable.
for (const [index, lesson] of lessons.entries()) {
  const target = index % 3;
  const moveCorrect = <T,>(items: T[], correct: number, destination: number) => {
    const copy = [...items];
    const [answer] = copy.splice(correct, 1);
    copy.splice(destination, 0, answer);
    return copy;
  };
  lesson.choices = moveCorrect(lesson.choices, lesson.answer, target);
  lesson.rationale = moveCorrect(lesson.rationale, lesson.answer, target);
  lesson.answer = target;
  lesson.scenario.choices = moveCorrect(lesson.scenario.choices, lesson.scenario.answer, (target + 1) % 3);
  lesson.scenario.feedback = moveCorrect(lesson.scenario.feedback, lesson.scenario.answer, (target + 1) % 3);
  lesson.scenario.answer = (target + 1) % 3;
}

const finalQuestions = [
  ["What should a teaching space help a learner do?", ["See and hear the teacher with few distractions", "Admire expensive decorations", "See private household areas"], 0],
  ["Where should a laptop camera usually be placed?", ["At floor level", "Near eye level on a stable surface", "Behind the teacher"], 1],
  ["What is a sensible laptop starting point for online lessons?", ["4 GB RAM and an old hard drive", "Any device without testing", "A supported system, 8 GB RAM and SSD"], 2],
  ["How should you choose between MTN, Airtel and Glo?", ["Test coverage and data at your teaching location", "Assume they work equally everywhere", "Choose without testing"], 0],
  ["What makes a useful internet backup?", ["An untested SIM", "A charged, tested connection that can work if the main one fails", "Another plan on the same failed device only"], 1],
  ["What should you do before buying a used teaching laptop?", ["Check only the brand", "Pay based on the seller’s promise", "Test the exact device, battery, camera, sound and classroom app"], 2],
  ["How can you improve your camera lighting simply?", ["Face a window or lamp placed in front of you", "Put a bright window behind you", "Turn off every light"], 0],
  ["What is the professional first step when power fails?", ["Say nothing and disappear", "Notify the learner and switch to a tested safe backup", "Keep teaching after the laptop battery dies"], 1],
  ["How can you check whether your microphone is clear?", ["Turn gain to maximum", "Trust the device label", "Record a short sample and listen back"], 2],
  ["When should you check your class link and equipment?", ["Before the learner arrives, with time to fix issues", "After the lesson", "Only after a learner complains"], 0],
  ["What should you do if your phone hotspot receives a call during class?", ["Assume data always stays stable", "Test call behaviour and prepare a separate backup", "Ignore it until a live lesson"], 1],
  ["Why keep lesson materials available offline?", ["To avoid preparing", "To use more mobile data", "So a temporary internet failure does not block your materials"], 2],
  ["What should you do before relying on a power bank for a laptop?", ["Check compatibility and power requirements", "Assume every power bank works", "Buy the most decorative one"], 0],
  ["How should you respond when video quality drops?", ["Keep repeating without telling the learner", "Communicate, try the tested backup, and consider audio-only", "End the call without explanation"], 1],
  ["What should a teacher do with private items in camera view?", ["Share them to look natural", "Ignore them", "Move or conceal them before class"], 2],
  ["What is the best way to use Teacher Vicky’s experience?", ["Adapt her ideas and test what fits your own situation", "Copy every detail without checking", "Assume experienced teachers never face outages"], 0],
  ["What should you do if your first network is unreliable?", ["Wait until the exam to look for data", "Switch to a tested backup and tell the learner", "Keep reconnecting without communication"], 1],
  ["What should you do before sharing your screen?", ["Leave private tabs open", "Share the whole desktop without checking", "Open the correct material and close private windows"], 2],
  ["What makes a second SIM a useful backup?", ["It has usable coverage, data and has been tested where you teach", "It is from the same network and untested", "It has no active data"], 0],
  ["What is the purpose of a repeatable pre-class checklist?", ["Guarantee that no technical problem can ever happen", "Catch issues early and prepare a response", "Replace lesson planning"], 1],
] as const;

export function ModuleOne({ previewMode = false }: { previewMode?: boolean }) {
  const [active, setActive] = useState(-1);
  const [completed, setCompleted] = useState<string[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [scenarioChoice, setScenarioChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false]);
  const [reflectionsByLesson, setReflectionsByLesson] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState(false);
  const [finalAnswers, setFinalAnswers] = useState<number[]>(Array(20).fill(-1));
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const autoCompletionAttempted = useRef(new Set<string>());
  const isIntroduction = active === -1;
  // The final-test screen uses `active === lessons.length`; keep lesson-based
  // state selectors pointed at the last real lesson while that screen renders.
  const lesson = lessons[Math.min(Math.max(active, 0), lessons.length - 1)];
  const reflections = reflectionsByLesson[lesson.key] ?? [];
  const reflectionsReady = !lesson.reflectionPrompts || lesson.reflectionPrompts.every((_, index) => Boolean(reflections[index]?.trim()));
  const ready = lesson.key === "module-1-teacher-vicky" || (choice === lesson.answer && scenarioChoice === lesson.scenario.answer && checked.slice(0, lesson.practice.length).every(Boolean) && reflectionsReady);
  const finishedCount = useMemo(() => lessons.filter((item) => completed.includes(item.key)).length + Number(completed.includes("module-1-introduction")) + Number(completed.includes("module-1-final-test")), [completed]);
  const totalProgressItems = lessons.length + 2;
  const progressPercent = Math.round((finishedCount / totalProgressItems) * 100);

  useEffect(() => {
    if (previewMode) {
      try {
        const saved = window.localStorage.getItem("myexpert-preview-module-1-progress");
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed)) setCompleted(parsed.filter((key): key is string => typeof key === "string"));
        }
      } catch { /* Preview progress is optional when browser storage is unavailable. */ }
      setLoading(false);
      return;
    }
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

  function updateCompleted(key: string) {
    setCompleted((previous) => {
      const next = previous.includes(key) ? previous : [...previous, key];
      if (previewMode) {
        try { window.localStorage.setItem("myexpert-preview-module-1-progress", JSON.stringify(next)); } catch { /* Keep the visible session progress even without storage. */ }
      }
      return next;
    });
  }

  async function markKeyComplete(key: string) {
    if (completed.includes(key) || saving) return;
    if (previewMode) {
      updateCompleted(key);
      setMessage(key === "module-1-introduction" ? "Introduction complete. Your preview progress is saved in this browser." : "Preview only. Your progress is saved in this browser.");
      return;
    }
    setSaving(true); setMessage("");
    try {
      const response = await fetch("/api/classroom/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonKey: key }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Progress could not be saved.");
      updateCompleted(key);
      setMessage(key === "module-1-introduction" ? "Introduction complete. Your progress is saved to your account." : "Lesson complete. Your progress is saved to your account.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Progress could not be saved. Please try again."); }
    finally { setSaving(false); }
  }

  async function markComplete() {
    if (!ready || saving) return;
    await markKeyComplete(lesson.key);
  }

  useEffect(() => {
    if (active < 0 || active >= lessons.length || lesson.key === "module-1-teacher-vicky" || !ready || loading || saving || completed.includes(lesson.key) || autoCompletionAttempted.current.has(lesson.key)) return;
    autoCompletionAttempted.current.add(lesson.key);
    void markComplete();
  }, [active, completed, lesson.key, loading, ready, saving]);

  async function submitFinalTest() {
    const score = finalQuestions.reduce((sum, question, index) => sum + Number(finalAnswers[index] === question[2]), 0);
    setFinalScore(score);
    if (score >= 14) await markKeyComplete("module-1-final-test");
  }

  return <section className="module-one" aria-label="Module 1 lessons">
    {previewMode && <div className="notice module-one-preview-notice"><strong>Free course preview.</strong> You can work through lessons without payment. Preview progress stays in this browser; sign in to save it to your account.</div>}
    <aside className="module-one-sidebar" aria-label="Module 1 navigation and progress">
      <div className="prep-progress-copy"><span>MODULE PROGRESS</span><strong>{finishedCount}/{totalProgressItems} · {progressPercent}%</strong></div>
      <div className="prep-progress-track" role="progressbar" aria-label="Module 1 progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent}><span style={{ width: `${progressPercent}%` }} /></div>
      <p className="module-one-time-estimate">Estimated study time: 46 minutes, plus Teacher Vicky’s video. Real equipment and network tests may take longer.</p>
      <ol className="prep-lesson-list">
        <li><button type="button" className={`prep-lesson-link ${isIntroduction ? "is-current" : ""}`} aria-current={isIntroduction ? "step" : undefined} onClick={() => { setActive(-1); setMessage(""); }}><span className={`prep-lesson-number ${completed.includes("module-1-introduction") ? "is-complete" : ""}`}>{completed.includes("module-1-introduction") ? "✓" : "▶"}</span><span><strong>Module 1 introduction video</strong><small>{completed.includes("module-1-introduction") ? "Complete" : "Watch before the lessons"}</small></span></button></li>
        {lessons.map((item, index) => <li key={item.key}><button type="button" className={`prep-lesson-link ${active === index ? "is-current" : ""}`} aria-current={active === index ? "step" : undefined} onClick={() => selectLesson(index)}><span className={`prep-lesson-number ${completed.includes(item.key) ? "is-complete" : ""}`}>{completed.includes(item.key) ? "✓" : String(index + 1).padStart(2, "0")}</span><span><strong>{item.title}</strong><small>{item.time}{completed.includes(item.key) ? " · Complete" : ""}</small></span></button></li>)}
        <li><button type="button" className={`prep-lesson-link ${active === lessons.length ? "is-current" : ""}`} onClick={() => { setActive(lessons.length); setMessage(""); }}><span className={`prep-lesson-number ${completed.includes("module-1-final-test") ? "is-complete" : ""}`}>{completed.includes("module-1-final-test") ? "✓" : "07"}</span><span><strong>Module 1 final test</strong><small>20 questions · 70% to pass</small></span></button></li>
      </ol>
    </aside>
    <div className="module-one-main">
      {active === lessons.length ? <section className="module-one-content"><span className="section-label">MODULE 1 FINAL TEST · 20 QUESTIONS · PASS MARK 70%</span><h2>Show what you’ve learned.</h2><p>Answer all 20 questions. You need at least 14 correct answers to pass this test. Module 2 is open during this review period. There is no assignment submission for Module 1.</p>{finalQuestions.map(([question, options], qIndex) => <section className="module-one-scenario" key={question}><h3>{qIndex + 1}. {question}</h3><div className="prep-choices">{options.map((option, optionIndex) => <button type="button" key={option} className={`prep-choice ${finalAnswers[qIndex] === optionIndex ? "is-selected" : ""}`} onClick={() => setFinalAnswers((old) => old.map((value, index) => index === qIndex ? optionIndex : value))}><span className="prep-choice-marker">{String.fromCharCode(65 + optionIndex)}</span>{option}</button>)}</div></section>)}<button className="button button-gold" type="button" disabled={finalAnswers.some((answer) => answer < 0) || saving} onClick={() => void submitFinalTest()}>Submit final test</button>{finalScore !== null && <p role="status">Score: {finalScore}/20 ({finalScore * 5}%). {finalScore >= 14 ? "Passed. You met the Module 1 test requirement. Module 2 remains open during this review period." : "Not passed yet. Review the lessons and try again; 14/20 is required."}</p>}</section> : isIntroduction ? <section className="module-one-intro-video" aria-labelledby="module-one-intro-heading">
        <div className="prep-topline"><span>MODULE 1 · BEFORE YOU BEGIN</span><span>Introduction video</span></div>
        <h2 id="module-one-intro-heading">Welcome to Teaching setup and equipment</h2>
        <p>Watch this introduction, then use the lesson list to work through each sub-module. You can pause, replay, or adjust the volume at any time.</p>
        <video controls playsInline preload="metadata" aria-label="Introduction video for Module 1: Teaching setup and equipment" onEnded={() => { void markKeyComplete("module-1-introduction"); }}>
          <source src="/videos/module-1-introduction.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>
        <div className="module-one-actions"><p className="module-one-save-state" role="status">{message || (completed.includes("module-1-introduction") ? "Introduction complete. You can replay it or choose a lesson." : "When you finish watching, this introduction will be marked complete in the sidebar.")}</p><button className="button button-quiet" type="button" onClick={() => selectLesson(0)}>Start the first lesson →</button></div>
      </section> : <>
      <div className="prep-topline"><span>SUB-MODULE {String(active + 1).padStart(2, "0")} OF {lessons.length}</span><span>{lesson.time}</span></div>
      <h2>{lesson.title}</h2>
      <p className="prep-explanation">{lesson.intro}</p>
      <div className="module-one-deep-dive">{lesson.sections.map((section) => <section className="module-one-content" key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}</section>)}</div>
      {lesson.video && <section className="module-one-resources" aria-label="Lesson video resource"><span className="section-label">WATCH A PRACTICAL GUIDE</span><h3>{lesson.video.title}</h3><p>This video plays here in the lesson, so you can watch it without leaving the MyExpert website.</p><div className="module-one-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${lesson.video.id}?rel=0`} title={lesson.video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div></section>}
      {lesson.videoPending && <section className="module-one-resources" aria-label="Teacher Vicky video session"><span className="section-label">TEACHER VICKY · PRACTICAL SESSION</span><h3>Video session will be embedded here</h3><p>The lesson content and reflection activities are ready. The YouTube video can be added here later and will play inside the MyExpert website.</p></section>}
      {lesson.key !== "module-1-teacher-vicky" && <section className="prep-practice">
        <span className="section-label">CHECK YOUR UNDERSTANDING</span><h3>{lesson.question}</h3>
        <div className="prep-choices">{lesson.choices.map((text, index) => <button type="button" key={text} className={`prep-choice ${choice === index ? "is-selected" : ""} ${choice === index && choice === lesson.answer ? "is-correct" : ""} ${choice === index && choice !== lesson.answer ? "is-incorrect" : ""}`} onClick={() => { setChoice(index); setMessage(""); }} aria-pressed={choice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>
        {choice !== null && <p className={`prep-feedback ${choice === lesson.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.rationale[choice]}</p>}
        <section className="module-one-scenario"><span className="section-label">PRACTISE A REAL SITUATION</span><h3>{lesson.scenario.prompt}</h3><div className="prep-choices">{lesson.scenario.choices.map((text, index) => <button type="button" key={text} className={`prep-choice ${scenarioChoice === index ? "is-selected" : ""} ${scenarioChoice === index && scenarioChoice === lesson.scenario.answer ? "is-correct" : ""} ${scenarioChoice === index && scenarioChoice !== lesson.scenario.answer ? "is-incorrect" : ""}`} onClick={() => { setScenarioChoice(index); setMessage(""); }} aria-pressed={scenarioChoice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + index)}</span>{text}</button>)}</div>{scenarioChoice !== null && <p className={`prep-feedback ${scenarioChoice === lesson.scenario.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.scenario.feedback[scenarioChoice]}</p>}</section>
        <div className="module-one-checklist"><h4>Your action plan</h4><p>Complete these real actions. This sub-module will be marked complete automatically when you finish.</p>{lesson.practice.map((item, index) => <label key={item}><input type="checkbox" checked={checked[index]} onChange={(event) => { const next = [...checked]; next[index] = event.target.checked; setChecked(next); setMessage(""); }} /><span>{item}</span></label>)}</div>
      </section>}
      <div className="module-one-actions"><p className="module-one-save-state" role="status">{loading ? "Loading your saved progress…" : loadError ? "Your lesson is available, but saved progress could not be loaded. Refresh this page to try again." : message || (completed.includes(lesson.key) ? "This lesson is saved as complete." : lesson.key === "module-1-teacher-vicky" ? "When you finish Teacher Vicky’s session, mark this sub-module complete." : "Complete both checks and the action plan; this sub-module will then be marked automatically.")}</p>{lesson.key === "module-1-teacher-vicky" && <button className="button button-gold" type="button" disabled={saving || loading || completed.includes(lesson.key)} onClick={markComplete}>{saving ? "Saving…" : completed.includes(lesson.key) ? "Completed ✓" : "Mark sub-module complete"}</button>}{(loadError || (message && !completed.includes(lesson.key))) && lesson.key !== "module-1-teacher-vicky" && <button className="button button-gold" type="button" disabled={!ready || saving || loading} onClick={markComplete}>{saving ? "Saving…" : "Retry saving completion"}</button>}</div>
      {finishedCount === totalProgressItems && <div className="notice module-one-complete"><strong>Module 1 complete.</strong> You passed the final test and completed the introduction and six teaching setup lessons. {previewMode ? "Your preview progress is saved in this browser." : "Your progress is saved to your account."}</div>}
      <nav className="module-one-nav" aria-label="Lesson navigation"><button type="button" className="button button-quiet" disabled={active === 0} onClick={() => selectLesson(active - 1)}>← Previous lesson</button><button type="button" className="button button-quiet" disabled={active === lessons.length - 1} onClick={() => selectLesson(active + 1)}>Next lesson →</button></nav>
      </>}
    </div>
  </section>;
}
