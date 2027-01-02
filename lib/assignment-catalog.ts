export const assignmentCatalog = [
  {
    key: "module-1-setup-evidence", module: 1, title: "Teaching setup evidence", kind: "Setup checklist and test recording",
    instructions: "Submit your completed teaching-space checklist and a short test recording. Show your camera framing and light, then say a few sentences so a reviewer can hear your microphone. Explain your primary internet connection and tested backup in the written response. Do not show private household information.",
    deliverables: ["Checklist or written setup notes", "Short audio or video test", "Primary and backup connection plan"],
  },
  {
    key: "module-2-grammar-phonology-check", module: 2, title: "Grammar and phonology practice check", kind: "Short written language review",
    instructions: "Answer each item and explain your reasoning in a phrase: (1) choose the natural form: ‘She ___ here since 2022’ (has lived / lives); (2) correct ‘He go to work every day’; (3) explain the time difference between ‘I work here’ and ‘I am working here this week’; (4) identify the word stress in ‘TEAcher’; (5) name the sound contrast between ‘ship’ and ‘sheep’; (6) write one simple way to help a learner hear that contrast; (7) add a polite question a learner can use to ask for directions; (8) write one instruction-check question for a short speaking task. This is a practice submission for tutor feedback, not an automated proficiency score.",
    deliverables: ["Answers to all eight prompts", "One sentence describing which item you found hardest"],
  },
  {
    key: "module-2-lesson-plan", module: 2, title: "Short English lesson plan", kind: "One 20-minute lesson plan",
    instructions: "Plan one 20-minute lesson for a named learner level and goal. State one observable learning outcome, the target language, and the learner context. Include at least three timed stages, teacher and learner actions, one check for meaning, one check for instructions, a supported practice task, a communicative task, and one easier and one stretch option. Finish with the evidence you will use to decide whether the learner reached the outcome.",
    deliverables: ["Lesson plan file or written response", "Learning outcome and success evidence", "Support and stretch option"],
  },
  {
    key: "module-3-introduction-video", module: 3, title: "Professional introduction video", kind: "One to two minute video",
    instructions: "Submit the final one to two minute introduction video. It should introduce you professionally, give truthful evidence about your background, describe the learners or role you are targeting, explain how you help learners, and close warmly. Review image, sound, pacing, and link permissions before submitting. You may upload a file up to 50 MB or paste a secure HTTPS viewing link.",
    deliverables: ["Final one to two minute video", "Optional brief note naming the role or learner group you targeted"],
  },
  {
    key: "module-4-tailored-cvs", module: 3, title: "Two tailored ESL CVs", kind: "Young learner and adult learner versions",
    instructions: "Submit two accurate CV versions. Tailor one for a young learner role and the other for an adult learner role, or choose two real role types you are targeting. Keep dates, qualifications, employers, and experience truthful and consistent. Include a short note identifying what you changed between versions and why.",
    deliverables: ["CV version 1", "CV version 2", "Short tailoring note"],
  },
  {
    key: "module-5-teaching-demonstrations", module: 5, title: "Three teaching demonstrations", kind: "Three 20-minute demonstrations",
    instructions: "Submit evidence for three distinct 20-minute demonstrations. Each should have one learner outcome, teacher modelling, several learner turns, a check for understanding, feedback, and a short reflection. Use the platform assigned by the academy or explain which practice platform you used. You may upload smaller files or share a secure HTTPS link. Do not record another person without the required consent and academy process.",
    deliverables: ["Demo 1 recording or approved evidence", "Demo 2 recording or approved evidence", "Demo 3 recording or approved evidence", "One reflection for each demo"],
  },
  {
    key: "module-6-job-applications", module: 5, title: "Three tailored job applications", kind: "Application evidence and tracker",
    instructions: "Document three suitable real applications. For each, include the role and employer, a verifiable source or job link, the date submitted, which CV/video version you used, and one sentence about how you tailored the application. Do not include passwords, OTPs, bank credentials, or unnecessary identity documents. Redact private contact details if your evidence is visible to a practice reviewer.",
    deliverables: ["Three application records", "Application tracker or written summary", "One tailored message example"],
  },
  {
    key: "module-6-mock-interview", module: 5, title: "Mock interview and career plan", kind: "Interview evidence and four-week plan",
    instructions: "Complete a 15–20 minute mock interview with a tutor or practice partner. Submit an approved recording, tutor confirmation, or written interview reflection according to the academy’s instructions. Include three pieces of feedback and one specific change you will make. Add a realistic four-week career plan with dated actions and evidence of completion.",
    deliverables: ["Mock interview evidence or reflection", "Three feedback points", "Four-week career action plan"],
  },
] as const;

export type AssignmentKey = (typeof assignmentCatalog)[number]["key"];
export function getAssignment(key: string) {
  return assignmentCatalog.find((assignment) => assignment.key === key);
}
