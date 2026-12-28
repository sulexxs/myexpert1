import type { Metadata } from "next";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Frequently asked questions" };
const questions = [
  ["Who is the programme for?","MyExpert is for international applicants who want to prepare for online English teaching."],
  ["How long is the programme?","The curriculum is designed as an eight-week pathway. Lessons are self-paced, so the eight weeks describe the learning plan rather than a fixed attendance period."],
  ["What is the English readiness check?","It is a 50-question learning checkpoint. A score of at least 30/50 is a pass, but during the current free preview it does not block Module 1. It is not an admission decision."],
  ["Do I have to take the English preparation class?","No. The 60-minute preparation class is optional. You can open it first or go straight to the English readiness check."],
  ["How many attempts are available for the English check?","The planned rules require at least 12 hours between attempts, with a maximum of two attempts in any rolling 24-hour period."],
  ["When do I get access to the training?","Available preview materials are open to everyone and do not require payment. Payment and enrolment conditions will be added when the course is ready."],
  ["How will the lessons work?","Modules will be broken into shorter interactive lessons with practice activities, knowledge checks and feedback. The learning platform is planned to support pausing and resuming, revisiting completed lessons and tracking progress."],
  ["What practical work is included?","The curriculum includes a setup checklist and test recording, a lesson plan, an introduction video, two CV versions, three demonstration lessons, three applications and a mock interview."],
  ["What certificate does MyExpert award?","Students who meet the completion requirements can receive a MyExpert Certificate of Completion. It is not an externally accredited TEFL or TESOL qualification."],
];
export default function FaqPage() {
  return <main><PageIntro label="COMMON QUESTIONS" title="Get to know MyExpert.">Find answers about enrolment, the English readiness check, programme delivery and certification.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="faq-list">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><div className="faq-answer">{answer}</div></details>)}</div><p className="notice">More admissions and programme information will be added as the student platform is developed.</p></section>
  </main>;
}
