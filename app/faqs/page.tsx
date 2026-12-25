import type { Metadata } from "next";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Frequently asked questions" };
const questions = [
  ["Who is the programme for?","MyExpert is for international applicants who want to prepare for online English teaching."],
  ["How long is the programme?","The curriculum is designed as an eight-week pathway. Lessons are self-paced, so the eight weeks describe the learning plan rather than a fixed attendance period."],
  ["What is the English entrance examination?","It is a compulsory, automatically marked examination with 50 multiple-choice questions. Applicants need at least 30 correct answers to qualify for the payment step."],
  ["How many exam attempts are available?","Applicants must wait at least 12 hours between attempts and are limited to two attempts in any rolling 24-hour period."],
  ["When do I get access to the training?","Applicants who pass can review the programme fee. Student learning access starts after the payment is verified."],
  ["Can I pause and resume my learning?","The learning platform is planned to support pausing and resuming lessons, revisiting completed lessons and tracking progress."],
  ["What practical work is included?","The curriculum includes a setup checklist and test recording, a lesson plan, an introduction video, two CV versions, three demonstration lessons, three applications and a mock interview."],
  ["What certificate does MyExpert award?","Students who meet the completion requirements can receive a MyExpert Certificate of Completion. It is not an externally accredited TEFL or TESOL qualification."],
];
export default function FaqPage() {
  return <main><PageIntro label="COMMON QUESTIONS" title="Get to know MyExpert.">Find answers about admissions, the English examination, programme delivery and certification.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="faq-list">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><div className="faq-answer">{answer}</div></details>)}</div><p className="notice">More admissions and programme information will be added as the student platform is developed.</p></section>
  </main>;
}
