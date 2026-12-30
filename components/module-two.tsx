"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Lesson = {
  key: string; title: string; time: string; intro: string;
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  question: string; choices: string[]; answer: number; rationale: string[];
  scenario: { prompt: string; choices: string[]; answer: number; feedback: string[] };
  practice: string[];
  video?: { id: string; title: string };
};

const lessons: Lesson[] = [
  {
    key: "module-2-grammar-teaching", title: "Teach grammar through meaning", time: "20 minutes",
    intro: "Teaching grammar is more than naming parts of speech or asking learners to memorise rules. An ESL teacher helps people notice how a form works, connect it to meaning, practise it accurately, and use it to communicate something real.",
    sections: [
      { heading: "Begin with the learner’s message", paragraphs: ["Consider the difference between ‘I work in Lagos’ and ‘I am working in Lagos this week.’ The first can describe a regular situation; the second can describe a temporary one around now. A learner needs to understand what the speaker means and when the sentence fits, not only repeat the labels present simple and present continuous.", "Before teaching a grammar point, identify three things: its form (how the words are built), its meaning (what the speaker intends), and its use (when a person would choose it). For ‘She has lived here for five years’, learners need to notice the subject plus has/have plus past participle, understand a period continuing to now, and see how it answers a question about duration."] },
      { heading: "Make the pattern visible", paragraphs: ["Use a short situation, picture, question, or pair of example sentences. Ask learners what they notice. Underline or colour the target words, then guide them to describe the pattern. Keep the explanation focused on the one point the lesson objective names. Long grammar lectures can crowd out the learner’s time to practise.", "Check meaning with a clear example and a contrasting example. For ‘I have visited Accra’, ask whether the exact time is stated. For ‘I visited Accra last year’, ask whether the time is finished. These questions reveal understanding better than asking ‘Do you understand?’"] },
      { heading: "Move from guided practice to communication", paragraphs: ["First give learners a safe, controlled task: choose the correct form, complete a sentence, or correct a small set of examples. Then give a more open task where they need the language to share real information, such as describing a usual routine and a temporary change. Listen for the target form and the message. Correct recurring errors after the learner has finished a thought when immediate interruption would break fluency.", "A useful lesson sequence is context and meaning, noticing the form, short accuracy practice, communicative use, and a final check. It is a planning aid, not a fixed script; a learner who already knows the form may need less explanation and more meaningful use."] },
      { heading: "Correct without discouraging", paragraphs: ["Choose feedback based on the goal. During accuracy practice, a quick prompt such as ‘Try that again: she…?’ may help a learner self-correct. During a fluency task, note two important patterns and discuss them afterwards. Give the learner a chance to repair the sentence before supplying the answer.", "Do not label a learner careless or unintelligent because of an error. Errors show what a learner is still building. Respond to the language and keep the person respected."] },
    ],
    question: "When preparing to teach a grammar point, what should you identify first?",
    choices: ["The form, meaning, and communicative use of the target language", "A long list of grammar terms for the learner to copy", "The number of examples, without deciding what the learner should be able to do"], answer: 0,
    rationale: ["Correct. Form, meaning, and use help you explain the language and design practice with a clear purpose.", "Grammar terminology can help some learners, but copying terms alone does not show they can understand or use the form.", "Examples need to serve a learning outcome; volume by itself is not a teaching plan."],
    scenario: { prompt: "Your learner says, ‘I am living in Abuja since 2022.’ You are teaching the present perfect. What is the most useful response?", choices: ["Ask a guiding question about when it began and whether it continues, then model ‘I have lived in Abuja since 2022’ and let the learner try again", "Say ‘Wrong’ and immediately move to the next activity", "Tell the learner to memorise every tense name before speaking again"], answer: 0,
      feedback: ["Good. You link the correction to time and meaning, model a useful form, and invite the learner to produce it.", "A bare ‘wrong’ gives no clue and may make the learner less willing to try.", "The learner needs a clear, relevant language model and practice; memorising labels is not a substitute."] },
    practice: ["Choose one grammar point you know well and write its form, meaning, and use", "Create one example and one contrasting example that make the meaning clear", "Write one short accuracy task and one real communication task"],
  },
  {
    key: "module-2-pronunciation-phonology", title: "Teach pronunciation and phonology clearly", time: "20 minutes",
    intro: "Pronunciation instruction helps learners understand and be understood. The goal is clear, confident communication, not erasing a learner’s identity or demanding one perfect accent. Work with sounds, word stress, sentence stress, rhythm, and intonation in a respectful way.",
    sections: [
      { heading: "Hear the difference before naming it", paragraphs: ["Phonology is the study of how speech sounds work in a language. A phoneme is a sound difference that can distinguish words. For example, the vowel sounds in ‘ship’ and ‘sheep’ differ in English and change the word. Learners may not hear a distinction at first, so model it slowly, use a simple mouth-position clue, and let them listen and choose before asking them to produce it.", "Use a minimal pair only when it serves the learner’s actual communication need. A minimal pair has one sound contrast and a different meaning, such as ‘ship’ and ‘sheep’. Keep the practice supportive: listen, identify, repeat, then use the word in a short phrase or message."] },
      { heading: "Teach sounds, stress, and connected speech", paragraphs: ["Show where the tongue, lips, and jaw move when it helps. A mirror or phone camera can let the learner observe their mouth. Give one manageable cue, such as ‘round your lips’ or ‘hold the vowel a little longer’, rather than several corrections at once.", "English listeners often rely on stressed words to follow a sentence. Compare ‘I wanted the BLUE one’ with ‘I wanted the new one’ and make the focus word clear. In connected speech, sounds may link or weaken; learners benefit from hearing natural speech and then practising a short phrase at a comfortable pace. Explain that natural connected speech is not careless speech."] },
      { heading: "Use a dependable pronunciation routine", paragraphs: ["A short teaching cycle can be: establish the meaning, model the sound or phrase, let the learner listen and identify, practise together, practise independently, then use it in a short communicative task. Record a before-and-after sample if the learner agrees, so progress is visible. Give feedback on one high-value feature at a time.", "Do not mock an accent or imply that a Nigerian, Ghanaian, Indian, British, American, or other identity is a mistake. Ask whether the words are understandable in context, identify the specific sound or stress issue, and practise that feature. Intelligibility and confidence are the purpose."] },
      { heading: "Introduce phonemic symbols carefully", paragraphs: ["The International Phonetic Alphabet can show sounds more consistently than ordinary spelling, because English spelling does not always tell a learner how a word is pronounced. Start with symbols that answer a current question and teach their sound with spoken examples. A chart is a reference tool; it should not become a wall of symbols learners must memorise before communicating."] },
    ],
    question: "What should be the main aim of pronunciation teaching?",
    choices: ["Help the learner communicate clearly while respecting their identity and accent", "Make every learner sound exactly like one selected native speaker", "Correct every sound in every sentence, even when the meaning is clear"], answer: 0,
    rationale: ["Correct. Pronunciation supports clear communication and confidence while respecting legitimate accent variation.", "There is no single accent that every learner must adopt to communicate successfully.", "Too much interruption can block communication and overwhelm the learner; prioritise the target and a small number of useful corrections."],
    scenario: { prompt: "A learner pronounces ‘ship’ and ‘sheep’ similarly, and their listener sometimes misunderstands. What should you do?", choices: ["Model the contrast, help the learner hear it, practise the mouth and vowel difference, then use both words in a meaningful phrase", "Tell the learner their accent is bad", "Ignore the confusion because all pronunciation practice is unnecessary"], answer: 0,
      feedback: ["Exactly. You identify a specific meaning-changing contrast and move from listening to supported production and use.", "Personal judgement does not teach the sound and can damage trust.", "A pronunciation feature that changes the intended word can matter; teach it respectfully and practically."] },
    practice: ["Choose one sound, stress pattern, or intonation feature to teach", "Write a simple listen-and-identify task with two or three examples", "Write one respectful feedback sentence that names the sound feature, not the learner’s identity"],
  },
  {
    key: "module-2-listening-speaking", title: "Build listening and speaking skills", time: "18 minutes",
    intro: "Listening and speaking work together in conversation, but they need different kinds of support. Listening activities should give the learner a reason to listen. Speaking activities should help the learner prepare an idea, express it, and get feedback that fits the lesson goal.",
    sections: [
      { heading: "Give listening a purpose", paragraphs: ["Before learners hear an audio clip or teacher read-aloud, prepare them with the topic and a small first task. For a first listen, they might choose the speaker’s main purpose or identify whether the conversation is formal or informal. On a second listen, they can complete details such as a time, place, or reason. Asking learners to catch every word immediately overloads working memory.", "Use material at a suitable level and make sure the audio is clear. If you read aloud, speak naturally and do not artificially distort your voice. Tell learners whether they can listen once, twice, or pause. After listening, ask them to compare answers and explain which clue helped them."] },
      { heading: "Prepare learners to speak", paragraphs: ["A learner may know a topic but need time to organise language. Offer a few words, a sentence frame, a planning minute, or a model answer. For example: ‘I recommend ___ because ___’ supports a learner giving an opinion. Remove the support gradually as confidence grows.", "Make the task purposeful: ask for directions, a recommendation, a short story, or a decision together. Give enough wait time after asking a question. Do not answer your own question after one second; learners often need quiet thinking time, especially when speaking in another language."] },
      { heading: "Balance accuracy and fluency", paragraphs: ["An accuracy task helps learners focus on a target form and practise it carefully. A fluency task gives them space to communicate a message with less interruption. Both matter. Tell learners what you are listening for: a grammar form, understandable key words, turn-taking, or a complete message.", "During a fluency task, take notes instead of correcting every sentence. Afterwards, praise a specific success and choose one or two patterns to work on. Invite the learner to improve an example with you. This makes feedback manageable and keeps the conversation moving."] },
    ],
    question: "What makes a listening task easier to approach?",
    choices: ["Give the learner a clear reason for listening and stage the task from main idea to useful details", "Ask the learner to remember every word on the first listen", "Play audio without checking whether it can be heard"], answer: 0,
    rationale: ["Correct. A purpose focuses attention and a staged task gives the learner a manageable way into the audio.", "Remembering every word is rarely necessary and creates an unnecessarily difficult first task.", "If the audio is not clear, the learner cannot show listening skill fairly. Check sound first."],
    scenario: { prompt: "Your learner is silent after you ask an open speaking question. What is a helpful next move?", choices: ["Give thinking time, offer a simple sentence starter or two choices, and then invite the learner to answer", "Immediately answer the question yourself and continue talking", "Tell the learner that silence proves they did not study"], answer: 0,
      feedback: ["Good. Wait time and a small scaffold make the speaking task more accessible while keeping the learner responsible for the answer.", "If the teacher fills every pause, the learner loses practice time.", "Silence can mean thinking, uncertainty, or a need for support; diagnose before judging."] },
    practice: ["Plan one first-listen question and one second-listen detail question", "Write a sentence starter for a learner who needs support to speak", "Decide which one or two speaking patterns you will note for feedback"],
  },
  {
    key: "module-2-reading-writing", title: "Teach reading and writing step by step", time: "18 minutes",
    intro: "Reading lessons help learners understand written messages and use strategies when they meet unfamiliar text. Writing lessons help them shape a message for a reader. Both skills improve when the teacher breaks a large task into visible steps.",
    sections: [
      { heading: "Before, during, and after reading", paragraphs: ["Before reading, set a purpose and activate only the background knowledge the text needs. Ask a prediction from the title or image. Do not explain every unfamiliar word first; that can remove the learner’s opportunity to practise using context.", "During reading, begin with a manageable task such as finding the main idea, then move to evidence and details. Teach learners to notice headings, repeated words, pronouns, connectors, and surrounding clues. After reading, ask them to summarise, compare viewpoints, or use information to make a decision. These stages make reading purposeful rather than a line-by-line translation exercise."] },
      { heading: "Teach vocabulary without stopping every sentence", paragraphs: ["Choose vocabulary that is important for the text or the learner’s goal. Help learners infer a possible meaning from context, check it, and use the word in a new sentence. Explain that a dictionary is useful when context is not enough, but looking up every word can interrupt comprehension.", "Ask learners to point to the clue they used. If a word remains essential and confusing, explain it briefly and return to the reading task. The aim is both understanding this text and building strategies for the next one."] },
      { heading: "Make writing a process", paragraphs: ["Before drafting, identify who will read the text and what the writer wants the reader to understand or do. A message to a friend, a job application email, and a formal complaint need different choices. Learners should see a model and notice its organisation, tone, and useful phrases.", "Guide the learner through planning, a first draft, feedback, revision, and proofreading. Feedback should point to a next action: ‘Add one example to support this point’ is more useful than ‘Improve your writing’. Correct selected language issues after the message and organisation are clear."] },
      { heading: "Check both meaning and form", paragraphs: ["A writing checklist can include: Does the text answer the task? Can the reader follow the ideas? Are paragraphs organised? Are the target grammar and key vocabulary accurate? Is the tone right for the reader? Ask learners to check one category at a time, then reread the whole message as a reader."] },
    ],
    question: "What is a useful first reading task for a learner meeting a new text?",
    choices: ["Give a clear purpose such as identifying the main idea before asking for details", "Translate every word before reading the text", "Ask detailed comprehension questions before the learner has seen the text"], answer: 0,
    rationale: ["Correct. A main-idea task gives the learner a first route through the text, followed by more focused reading.", "Translating every word can overwhelm the task and prevent learners from practising reading strategies.", "Learners need access to the text before they can fairly find evidence in it."],
    scenario: { prompt: "A learner writes a clear email but has several grammar errors. How can you give useful feedback?", choices: ["First recognise that the message is clear, then select a few recurring errors and guide the learner to revise them", "Rewrite the whole email without showing what changed", "Mark every line wrong and give no explanation"], answer: 0,
      feedback: ["Right. You preserve the learner’s success and make revision specific and manageable.", "A rewritten answer can hide the learner’s learning opportunity and does not explain the changes.", "A list of red marks without a next step can feel discouraging and unclear."] },
    practice: ["Choose a short text and write one main-idea question and two detail questions", "Create a three-step writing plan: plan, draft, revise", "Write a learner-friendly feedback comment with one clear next action"],
  },
  {
    key: "module-2-lesson-planning", title: "Plan a lesson with a clear outcome", time: "22 minutes",
    intro: "A lesson plan is a practical map. It helps you decide what the learner will learn, how they will practise, how you will notice progress, and what you will do if the task is too easy or too hard. It should guide teaching without making you ignore the learner in front of you.",
    sections: [
      { heading: "Write an outcome you can observe", paragraphs: ["Avoid objectives such as ‘understand past tense’ when you cannot see or hear understanding directly. Write what the learner will do: ‘By the end of the lesson, the learner can describe three finished events using regular past-tense verbs in a short spoken story.’ This outcome names the performance, language focus, and context.", "Check that the outcome fits the lesson time and the learner’s level. A short lesson should not promise mastery of a whole grammar system. Choose one useful step, such as asking follow-up questions in a conversation, and collect evidence of it at the end."] },
      { heading: "Plan stages that lead to the outcome", paragraphs: ["A practical 30-minute one-to-one lesson might use: a short greeting and diagnostic question; a context that introduces the target; a focused explanation or model; guided practice; a communicative task; and a final check with feedback. Adjust timing to the learner’s needs. Write one teacher action and one learner action for each stage so your plan does not become a lecture outline.", "For example, if the outcome is asking for directions, the teacher may model a short exchange and highlight polite question forms. The learner then practises with a simple map and later gives directions in a new situation. The final check asks the learner to complete a fresh route without copying the model."] },
      { heading: "Plan checks before you teach", paragraphs: ["A concept check should test the intended meaning. If teaching ‘She has worked here for three years’, ask ‘Did she start three years ago?’ and ‘Does she still work here?’ rather than asking ‘Do you understand the present perfect?’ An instruction check should confirm what learners will do: ‘Are you writing or speaking?’ ‘How many examples?’ Keep questions short and non-trick.", "Decide what evidence will show the outcome. It might be a spoken response, a completed paragraph, correct choices with explanations, or the learner’s ability to use the target independently. If the learner cannot do it yet, that is information for the next teaching move, not a reason to shame them."] },
      { heading: "Prepare a Plan B", paragraphs: ["Choose one easier support and one stretch option. For a speaking task, the support might be sentence starters and a smaller word bank; the stretch might be adding reasons or asking follow-up questions. Prepare a backup if a video, website, or connection fails, such as a downloaded picture, a shared document, or a spoken example.", "After class, record what learners could do and where they needed help. Use that evidence to adjust the next lesson. A useful plan changes when the learner’s evidence tells you to change it."] },
    ],
    question: "Which objective is easiest to assess at the end of a lesson?",
    choices: ["The learner can ask and answer three questions about a daily routine using the present simple", "The learner will know everything about English grammar", "The teacher will explain the present simple for fifteen minutes"], answer: 0,
    rationale: ["Correct. It describes an observable learner performance and names the language and context.", "This is too broad and cannot be demonstrated in one lesson.", "This describes teacher activity, not what the learner will be able to do."],
    scenario: { prompt: "You planned a video, but the learner’s internet cannot stream it. What is a strong response?", choices: ["Use your prepared downloaded or spoken alternative, preserve the lesson outcome, and note the technical issue", "Spend the whole lesson repeatedly reloading the video", "Change to an unrelated grammar topic without telling the learner why"], answer: 0,
      feedback: ["Exactly. The resource changed, but your learning outcome and the learner’s time remain protected.", "Repeated loading consumes class time without moving the learner toward the goal.", "If you need to change course, explain the adjustment and choose an alternative connected to the outcome."] },
    practice: ["Write one observable outcome for a 20-minute English lesson", "Add three stages with teacher action, learner action, and an approximate time", "Write one check for learning plus one support and one stretch option"],
  },
  {
    key: "module-2-classroom-management", title: "Manage an online language classroom", time: "18 minutes",
    intro: "Classroom management is how a teacher creates conditions for learning: clear routines, useful instructions, respectful relationships, fair participation, and calm responses when something goes wrong. In an online class, these choices need to be especially visible because the teacher cannot rely on physical room cues.",
    sections: [
      { heading: "Make routines and instructions clear", paragraphs: ["At the start, greet the learner, check sound, share the lesson goal, and explain how to ask for help or take a turn. Keep an agenda visible for longer sessions. Say one instruction at a time, show the example if useful, and check the learner knows what to do before they begin.", "Instructions should describe an action: ‘Read the three questions, listen once for the main idea, then tell me which answer you chose.’ Avoid a long explanation that hides the task inside several ideas. Use an instruction-checking question, or ICQ, such as ‘Are you listening for the main idea or writing every word?’"] },
      { heading: "Use questions to check meaning", paragraphs: ["A concept-checking question, or CCQ, checks whether the learner understands the meaning of a language item. If the example is ‘They are visiting tomorrow’, ask ‘Is the visit happening now or in the future?’ A CCQ is not a grammar quiz; it should make the relevant meaning visible with simple wording.", "Avoid vague checks such as ‘Okay?’ or ‘Understand?’ A learner may say yes to be polite or because they are unsure what to ask. Invite them to explain the idea, choose between examples, or use it in a new sentence."] },
      { heading: "Share speaking time fairly", paragraphs: ["In one-to-one teaching, the teacher can accidentally do most of the talking. After asking a question, wait. Give the learner time to think, type, or speak. Use prompts and examples to support them, then step back so they can complete the task. Notice whether your explanation is longer than the learner’s practice.", "Respond warmly to attempts. Praise a specific action, such as ‘You used because to give a reason’, rather than saying only ‘good’. If the learner is quiet, offer an easier entry point, a written response, two choices, or a short planning pause instead of interpreting silence as a lack of effort."] },
      { heading: "Respond calmly to disruption", paragraphs: ["If a learner appears distracted, restate the immediate task and offer a manageable next step. If technology fails, give a brief update and follow your backup plan. If a learner makes an error, correct the language in a way that matches the activity goal. If a disagreement arises, listen, set a respectful boundary, and return attention to the learning purpose.", "Keep records professional and private. Share only the information needed for tutoring, safeguarding, or programme support, following the school’s policy. Do not take screenshots or record a learner without the required permission and school process."] },
    ],
    question: "What does an effective instruction check do?",
    choices: ["Confirms the learner knows the action, order, or expected result of the task", "Tests whether the learner can define a teaching acronym", "Repeats the same long instruction more loudly"], answer: 0,
    rationale: ["Correct. A concise check confirms the learner can begin the task correctly.", "An acronym is not the purpose; check the task the learner must perform.", "If an instruction was unclear, change its wording and ask a focused check question."],
    scenario: { prompt: "You asked ‘Do you understand?’ and the learner says yes, but then starts the wrong task. What should you do next time?", choices: ["Give one short instruction and ask the learner to tell or show you what they will do", "Assume the learner is not listening", "Ask ‘understand?’ several more times"], answer: 0,
      feedback: ["Good. Asking the learner to demonstrate the first step checks the task directly and respectfully.", "The problem may be the instruction, not the learner’s attitude. Make the task clearer first.", "Repeating a vague check does not reveal whether the learner knows the next action."] },
    practice: ["Write a three-step instruction for one short online activity", "Create one ICQ about the task and one CCQ about a language meaning", "Plan one support for a quiet learner and one calm response to a connection interruption"],
  },
  {
    key: "module-2-tefl-certificate", title: "Understand TEFL training and certificates", time: "12 minutes",
    intro: "TEFL means Teaching English as a Foreign Language. Speaking English well is a valuable starting point, but teaching English is a separate professional skill. A TEFL course can help you practise lesson planning, grammar explanation, classroom management, feedback, and learner support. A certificate records course completion; it does not by itself guarantee a job or mean that every employer will accept the same provider.",
    sections: [
      { heading: "Know what a TEFL certificate represents", paragraphs: ["A TEFL certificate shows that you completed a particular training course and its assessments. Before enrolling anywhere, check the provider, course content, study hours, assessment rules, fees, certificate name, and how the certificate can be verified. Employers set their own requirements, so read actual job adverts and ask the employer which qualifications it accepts. MyExpert’s own completion certificate is separate from a TEFL certificate issued by another provider.", "Do not use a certificate title you have not earned, and do not assume that a free online course is automatically recognised by every school. Save the provider’s completion record and certificate in a secure place, and describe it accurately on your CV."] },
      { heading: "Study consistently and keep evidence", paragraphs: ["A steady routine is easier to maintain than trying to complete everything at once. Pick a realistic study time, take brief notes in your own words, complete the provider’s quizzes, and revisit topics you miss. Keep copies of your work and the final certificate, but protect personal information and follow the provider’s account and privacy instructions.", "The training becomes useful when you apply it. After studying a topic, plan a short activity, teach it to a willing colleague, and ask for specific feedback on your objective, explanation, learner practice, and feedback. Keep improving your teaching evidence alongside the certificate."] },
      { heading: "Explore a course provider carefully", paragraphs: ["The course provider named in the supplied lesson write-up is TeacherRecord. Its website is teacherrecord.com. Review its current course terms and requirements directly before creating an account or relying on a course for employment. Course availability, fees, conditions, and recognition can change.", "The walkthrough video below is embedded in this lesson so you can watch it without leaving MyExpert. You can pause it and return to the lesson text at any time."] },
    ],
    question: "What does a TEFL certificate most directly show?",
    choices: ["That you completed a particular course and its assessments", "That every school must hire you", "That speaking English automatically qualifies you to teach"], answer: 0,
    rationale: ["Correct. A certificate documents completion of the issuing provider’s course; employers still set their own requirements.", "No certificate guarantees employment. Check the requirements of each employer.", "Language ability helps, while teaching requires additional knowledge and practice."],
    scenario: { prompt: "You find a free TEFL course online and want to list it on your CV. What should you do first?", choices: ["Check the provider, course content, assessment, certificate details, and the requirements of roles you want", "Call it an accredited qualification without checking", "Assume every employer accepts it because it is free"], answer: 0,
      feedback: ["Good. Verify the details and describe exactly what you completed.", "Never claim accreditation or recognition without evidence from the relevant organisation.", "Employers decide what they accept; cost alone does not establish recognition."] },
    practice: ["Open the course-provider link and note two details you would verify before enrolling", "Write one accurate CV sentence that distinguishes course completion from guaranteed employment", "Choose a weekly study slot and one teaching skill you will practise after a lesson"],
    video: { id: "3suUOGX-aQU", title: "TeacherRecord course navigation walkthrough" },
  },
];

const finalQuestions: { question: string; choices: string[]; answer: number }[] = [
  { question: "Before teaching a grammar point, what should you identify?", choices: ["Its form, meaning, and communicative use", "Only the grammar label", "How many slides you can show"], answer: 0 },
  { question: "Which question is a useful concept check for ‘She has worked here for three years’?", choices: ["Do you understand the present perfect?", "Did she start three years ago, and does she still work here?", "Can you spell ‘present perfect’?"], answer: 1 },
  { question: "What is a minimal pair?", choices: ["Two long sentences with the same meaning", "A grammar rule and its exception", "Two words differing by one sound and having different meanings, such as ship and sheep"], answer: 2 },
  { question: "What is the main aim of pronunciation teaching?", choices: ["Make every learner adopt one accent", "Help learners communicate clearly and confidently while respecting identity", "Correct every sound immediately"], answer: 1 },
  { question: "How should a listening lesson usually begin?", choices: ["Give a clear purpose, then move from main idea to useful details", "Ask learners to memorise the full script", "Translate every word before they listen"], answer: 0 },
  { question: "During a fluency activity, what is usually helpful?", choices: ["Interrupt after every grammar error", "Take notes and discuss selected feedback after the learner finishes", "Avoid feedback altogether"], answer: 1 },
  { question: "Which sequence best describes a writing process?", choices: ["Proofread, submit, then decide the purpose", "Copy a model without changing it", "Plan, draft, receive feedback, revise, and proofread"], answer: 2 },
  { question: "Which lesson outcome is observable?", choices: ["The learner can describe three finished events using regular past-tense verbs", "The learner understands all English grammar", "The teacher talks about past tense for fifteen minutes"], answer: 0 },
  { question: "What is the difference between a CCQ and an ICQ?", choices: ["A CCQ checks spelling; an ICQ checks pronunciation", "A CCQ checks language meaning; an ICQ checks what the learner should do", "They are two names for the same test"], answer: 1 },
  { question: "A learner is quiet after an open question. What is a supportive next move?", choices: ["Assume the learner is lazy", "End the lesson immediately", "Give thinking time and offer a small scaffold, such as two choices or a sentence starter"], answer: 2 },
];

function optionOrder(correctIndex: number, desiredPosition: number) {
  const otherOptions = [0, 1, 2].filter((index) => index !== correctIndex);
  const order = [...otherOptions];
  order.splice(desiredPosition, 0, correctIndex);
  return order;
}

export function ModuleTwo({ previewMode = false }: { previewMode?: boolean }) {
  const [active, setActive] = useState(-1);
  const [completed, setCompleted] = useState<string[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [scenarioChoice, setScenarioChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean[]>(Array(3).fill(false));
  const [finalAnswers, setFinalAnswers] = useState<number[]>(Array(finalQuestions.length).fill(-1));
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState(false);
  const autoCompletionAttempted = useRef(new Set<string>());
  const isIntroduction = active === -1;
  const isFinalTest = active === lessons.length;
  const lesson = lessons[Math.min(Math.max(active, 0), lessons.length - 1)];
  const ready = choice === lesson.answer && scenarioChoice === lesson.scenario.answer && checked.every(Boolean);
  const finishedCount = useMemo(() => lessons.filter((item) => completed.includes(item.key)).length + Number(completed.includes("module-2-introduction")) + Number(completed.includes("module-2-final-test")), [completed]);
  const totalItems = lessons.length + 2;
  const progressPercent = Math.round((finishedCount / totalItems) * 100);

  useEffect(() => {
    if (previewMode) {
      try {
        const saved = window.localStorage.getItem("myexpert-preview-module-2-progress");
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed)) setCompleted(parsed.filter((key): key is string => typeof key === "string" && (lessons.some((item) => item.key === key) || key === "module-2-introduction" || key === "module-2-final-test")));
        }
      } catch { /* Preview progress is optional when browser storage is unavailable. */ }
      setLoading(false);
      return;
    }
    let alive = true;
    fetch("/api/classroom/progress", { cache: "no-store" }).then(async (response) => {
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not load progress");
      if (alive) setCompleted(Array.isArray(payload.completedLessons) ? payload.completedLessons.filter((key: string) => lessons.some((item) => item.key === key) || key === "module-2-introduction" || key === "module-2-final-test") : []);
    }).catch(() => { if (alive) setLoadError(true); }).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [previewMode]);

  function selectLesson(index: number) { setActive(index); setChoice(null); setScenarioChoice(null); setChecked(Array(3).fill(false)); setMessage(""); }
  function updateCompleted(key: string) {
    setCompleted((previous) => {
      const next = previous.includes(key) ? previous : [...previous, key];
      if (previewMode) {
        try { window.localStorage.setItem("myexpert-preview-module-2-progress", JSON.stringify(next)); } catch { /* Keep visible progress for this session if storage is unavailable. */ }
      }
      return next;
    });
  }
  async function markKeyComplete(key: string) {
    if (completed.includes(key) || saving) return;
    if (previewMode) { updateCompleted(key); setMessage("Preview only. Your progress is saved in this browser."); return; }
    setSaving(true); setMessage("");
    try {
      const response = await fetch("/api/classroom/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonKey: key }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Progress could not be saved.");
      updateCompleted(key); setMessage(key === "module-2-introduction" ? "Introduction complete. Your progress is saved to your account." : "Progress saved to your account.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Progress could not be saved. Please try again."); }
    finally { setSaving(false); }
  }
  async function markComplete() { if (ready && !saving) await markKeyComplete(lesson.key); }

  useEffect(() => {
    if (active < 0 || active >= lessons.length || !ready || loading || saving || completed.includes(lesson.key) || autoCompletionAttempted.current.has(lesson.key)) return;
    autoCompletionAttempted.current.add(lesson.key);
    void markComplete();
  }, [active, completed, lesson.key, loading, ready, saving]);

  async function submitFinalTest() {
    if (finalAnswers.some((answer) => answer < 0) || saving) return;
    const score = finalQuestions.reduce((sum, question, index) => sum + Number(finalAnswers[index] === question.answer), 0);
    setFinalScore(score);
    if (score >= 8) await markKeyComplete("module-2-final-test");
  }

  return <section className="module-one" aria-label="Module 2 lessons">
    {previewMode && <div className="notice module-one-preview-notice"><strong>Free course preview.</strong> You can work through these lessons without payment. Preview progress stays in this browser; sign in to save it to your account.</div>}
    <aside className="module-one-sidebar" aria-label="Module 2 navigation and progress">
      <div className="prep-progress-copy"><span>MODULE PROGRESS</span><strong>{finishedCount}/{totalItems} · {progressPercent}%</strong></div>
      <div className="prep-progress-track" role="progressbar" aria-label="Module 2 progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent}><span style={{ width: `${progressPercent}%` }} /></div>
      <p className="module-one-time-estimate">Estimated learning time: about 2 hours 8 minutes, plus the introduction and embedded walkthrough video.</p>
      <ol className="prep-lesson-list">
        <li><button type="button" className={`prep-lesson-link ${isIntroduction ? "is-current" : ""}`} aria-current={isIntroduction ? "step" : undefined} onClick={() => { setActive(-1); setMessage(""); }}><span className={`prep-lesson-number ${completed.includes("module-2-introduction") ? "is-complete" : ""}`}>{completed.includes("module-2-introduction") ? "✓" : "▶"}</span><span><strong>Module 2 introduction video</strong><small>{completed.includes("module-2-introduction") ? "Complete" : "Watch before the lessons"}</small></span></button></li>
        {lessons.map((item, index) => <li key={item.key}><button type="button" className={`prep-lesson-link ${active === index ? "is-current" : ""}`} aria-current={active === index ? "step" : undefined} onClick={() => selectLesson(index)}><span className={`prep-lesson-number ${completed.includes(item.key) ? "is-complete" : ""}`}>{completed.includes(item.key) ? "✓" : String(index + 1).padStart(2, "0")}</span><span><strong>{item.title}</strong><small>{item.time}{completed.includes(item.key) ? " · Complete" : ""}</small></span></button></li>)}
        <li><button type="button" className={`prep-lesson-link ${isFinalTest ? "is-current" : ""}`} aria-current={isFinalTest ? "step" : undefined} onClick={() => { setActive(lessons.length); setFinalScore(null); setMessage(""); }}><span className={`prep-lesson-number ${completed.includes("module-2-final-test") ? "is-complete" : ""}`}>{completed.includes("module-2-final-test") ? "✓" : String(lessons.length + 1).padStart(2, "0")}</span><span><strong>Module 2 final test</strong><small>10 questions · 80% to pass</small></span></button></li>
      </ol>
    </aside>
    <div className="module-one-main">
      {isIntroduction ? <section className="module-one-intro-video" aria-labelledby="module-two-intro-heading"><div className="prep-topline"><span>MODULE 2 · BEFORE YOU BEGIN</span><span>Introduction video</span></div><h2 id="module-two-intro-heading">Welcome to English and teaching foundations</h2><p>Watch the introduction first, then work through the seven lessons in the sidebar. You can pause, replay, and adjust the volume whenever you need.</p><video controls playsInline preload="metadata" aria-label="Introduction video for Module 2: English and teaching foundations" onEnded={() => { void markKeyComplete("module-2-introduction"); }}><source src="/videos/module-2-introduction.mp4" type="video/mp4" />Your browser does not support video playback.</video><div className="module-one-actions"><p className="module-one-save-state" role="status">{message || (completed.includes("module-2-introduction") ? "Introduction complete. You can replay it or choose a lesson." : "When you finish watching, this introduction will be marked complete in the sidebar.")}</p><button className="button button-quiet" type="button" onClick={() => selectLesson(0)}>Start the first lesson →</button></div></section> : isFinalTest ? <section className="module-one-content"><span className="section-label">MODULE 2 FINAL TEST · 10 QUESTIONS · PASS MARK 80%</span><h2>Show what you’ve learned.</h2><p>Answer all ten questions. You need at least 8 correct answers to pass. The questions check the grammar, pronunciation, language skills, lesson planning, classroom management, and TEFL topics in this module.</p>{finalQuestions.map((item, questionIndex) => { const order = optionOrder(item.answer, (questionIndex + 1) % 3); return <section className="module-one-scenario" key={item.question}><h3>{questionIndex + 1}. {item.question}</h3><div className="prep-choices">{order.map((optionIndex, displayIndex) => <button type="button" key={optionIndex} className={`prep-choice ${finalAnswers[questionIndex] === optionIndex ? "is-selected" : ""}`} aria-pressed={finalAnswers[questionIndex] === optionIndex} onClick={() => { setFinalScore(null); setFinalAnswers((previous) => previous.map((value, index) => index === questionIndex ? optionIndex : value)); }}><span className="prep-choice-marker">{String.fromCharCode(65 + displayIndex)}</span>{item.choices[optionIndex]}</button>)}</div></section>; })}<button className="button button-gold" type="button" disabled={finalAnswers.some((answer) => answer < 0) || saving || loading} onClick={() => void submitFinalTest()}>{saving ? "Saving…" : "Submit final test"}</button>{finalScore !== null && <p role="status">Score: {finalScore}/10 ({finalScore * 10}%). {finalScore >= 8 ? "Passed. You have completed the Module 2 final test." : "Review the lessons and try again; 8/10 is required to pass."}</p>}</section> : <>
        <div className="prep-topline"><span>LESSON {String(active + 1).padStart(2, "0")} OF {lessons.length}</span><span>{lesson.time}</span></div><h2>{lesson.title}</h2><p className="prep-explanation">{lesson.intro}</p>
        <div className="module-one-deep-dive">{lesson.sections.map((section) => <section className="module-one-content" key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</div>
        {lesson.video && <section className="module-one-resources" aria-label="TeacherRecord video walkthrough"><span className="section-label">WATCH INSIDE MYEXPERT</span><h3>{lesson.video.title}</h3><p>This walkthrough plays here, so you can stay in the MyExpert classroom.</p><div className="module-one-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${lesson.video.id}?rel=0`} title={lesson.video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><p>Explore the provider’s current course information at <a href="https://teacherrecord.com/" target="_blank" rel="noreferrer">TeacherRecord ↗</a>. The link opens separately so this lesson stays available.</p></section>}
        <section className="prep-practice"><span className="section-label">CHECK YOUR UNDERSTANDING</span><h3>{lesson.question}</h3>
          <div className="prep-choices">{optionOrder(lesson.answer, (active + 1) % 3).map((index, displayIndex) => <button type="button" key={index} className={`prep-choice ${choice === index ? "is-selected" : ""} ${choice === index && choice === lesson.answer ? "is-correct" : ""} ${choice === index && choice !== lesson.answer ? "is-incorrect" : ""}`} onClick={() => setChoice(index)} aria-pressed={choice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + displayIndex)}</span>{lesson.choices[index]}</button>)}</div>
          {choice !== null && <p className={`prep-feedback ${choice === lesson.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.rationale[choice]}</p>}
          <section className="module-one-scenario"><span className="section-label">PRACTISE A REAL SITUATION</span><h3>{lesson.scenario.prompt}</h3><div className="prep-choices">{optionOrder(lesson.scenario.answer, (active + 2) % 3).map((index, displayIndex) => <button type="button" key={index} className={`prep-choice ${scenarioChoice === index ? "is-selected" : ""} ${scenarioChoice === index && scenarioChoice === lesson.scenario.answer ? "is-correct" : ""} ${scenarioChoice === index && scenarioChoice !== lesson.scenario.answer ? "is-incorrect" : ""}`} onClick={() => setScenarioChoice(index)} aria-pressed={scenarioChoice === index}><span className="prep-choice-marker">{String.fromCharCode(65 + displayIndex)}</span>{lesson.scenario.choices[index]}</button>)}</div>{scenarioChoice !== null && <p className={`prep-feedback ${scenarioChoice === lesson.scenario.answer ? "is-correct" : "is-incorrect"}`} role="status">{lesson.scenario.feedback[scenarioChoice]}</p>}</section>
          <div className="module-one-checklist"><h4>Put it into practice</h4><p>Complete these actions. This lesson will be marked complete automatically when you finish.</p>{lesson.practice.map((item, index) => <label key={item}><input type="checkbox" checked={checked[index]} onChange={(event) => { const next = [...checked]; next[index] = event.target.checked; setChecked(next); setMessage(""); }} /><span>{item}</span></label>)}</div>
        </section>
        <div className="module-one-actions"><p className="module-one-save-state" role="status">{loading ? "Loading your saved progress…" : loadError ? "Your lesson is available, but saved progress could not be loaded. Refresh this page to try again." : message || (completed.includes(lesson.key) ? "This lesson is saved as complete." : "Complete both checks and the action plan; this lesson will then be marked automatically.")}</p>{(loadError || (message && !completed.includes(lesson.key))) && <button className="button button-gold" type="button" disabled={!ready || saving || loading} onClick={markComplete}>{saving ? "Saving…" : "Retry saving completion"}</button>}</div>
        </>}
      {finishedCount === totalItems && <div className="notice module-one-complete"><strong>Module 2 complete.</strong> You have finished the introduction, seven lessons, and passed the final test. {previewMode ? "Your preview progress is saved in this browser." : "Your progress is saved to your account."}</div>}
      {!isIntroduction && <nav className="module-one-nav" aria-label="Lesson navigation"><button type="button" className="button button-quiet" disabled={isIntroduction} onClick={() => { if (isFinalTest) { selectLesson(lessons.length - 1); return; } selectLesson(active - 1); }}>← Previous</button><button type="button" className="button button-quiet" disabled={isFinalTest} onClick={() => { if (active < lessons.length - 1) selectLesson(active + 1); else { setActive(lessons.length); setFinalScore(null); } }}>Next →</button></nav>}
    </div>
  </section>;
}
