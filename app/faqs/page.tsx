import type { Metadata } from "next";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Frequently asked questions" };
const questions = [
  ["Who is the programme for?","MyExpert is for international applicants who want to prepare for online English teaching."],
  ["How long is the programme?","The curriculum is designed as an eight-week pathway. Lessons are self-paced, so the eight weeks describe the learning plan rather than a fixed attendance period."],
  ["What is the English readiness check?","It is the first required course checkpoint after payment. It has 50 multiple-choice questions, and students need at least 30 correct answers to unlock the teaching modules. It is not an admission decision."],
  ["Do I have to take the English preparation class?","No. After payment, you can choose the optional 60-minute preparation class or go straight to the required English readiness check."],
  ["How many attempts are available for the English check?","The planned rules require at least 12 hours between attempts, with a maximum of two attempts in any rolling 24-hour period."],
  ["When do I get access to the training?","Course access starts after your programme payment is verified. The English readiness check is the first checkpoint inside the course."],
  ["How will the lessons work?","Modules will be broken into shorter interactive lessons with practice activities, knowledge checks and feedback. The learning platform is planned to support pausing and resuming, revisiting completed lessons and tracking progress."],
  ["What practical work is included?","The curriculum includes a setup checklist and test recording, a lesson plan, an introduction video, two CV versions, three demonstration lessons, three applications and a mock interview."],
  ["What certificate does MyExpert award?","Students who meet the completion requirements can receive a MyExpert Certificate of Completion. It is not an externally accredited TEFL or TESOL qualification."],
];
export default function FaqPage() {
  return <main><PageIntro label="COMMON QUESTIONS" title="Get to know MyExpert.">Find answers about enrolment, the English readiness check, programme delivery and certification.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="faq-list">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><div className="faq-answer">{answer}</div></details>)}</div><p className="notice">More admissions and programme information will be added as the student platform is developed.</p></section>
  </main>;
}
