import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Admissions" };
const steps = [
  ["Apply online","Create an account and submit your applicant details and education background."],
  ["Take the entrance examination","Complete 50 multiple-choice questions in English. The recommended time limit is 60 minutes."],
  ["Receive your result","The exam is marked automatically. A score of 30 out of 50 or above qualifies you for the next step."],
  ["Review the programme fee","Eligible applicants can review the configured fee and choose whether to continue."],
  ["Enrol and begin learning","After payment is verified, programme access opens and your self-paced learning journey begins."],
];
export default function AdmissionsPage() {
  return <main><PageIntro label="ADMISSIONS" title="Start with your English proficiency.">Admission begins with an application and a compulsory English proficiency entrance examination. Applicants can establish eligibility before paying for programme training.</PageIntro>
    <section className="page-content page-wrap content-narrow"><h2>How admission works</h2><div className="step-list">{steps.map(([title,description])=><article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      <h2>Entrance examination at a glance</h2><table className="info-table"><tbody><tr><th>Questions per attempt</th><td>50 multiple-choice questions</td></tr><tr><th>Answer choices</th><td>Four choices, one correct answer</td></tr><tr><th>Recommended duration</th><td>60 minutes</td></tr><tr><th>Pass mark</th><td>30/50 (60%)</td></tr><tr><th>Retake rules</th><td>At least 12 hours between attempts, with a maximum of two attempts in any rolling 24-hour period</td></tr><tr><th>Question selection</th><td>Balanced question categories and difficulty, with questions and answer options shuffled</td></tr></tbody></table>
      <div className="notice">Passing the entrance examination establishes English eligibility to proceed to payment. It does not grant programme access until payment is verified, and it does not guarantee a teaching certificate.</div>
      <p>Application records, examination scoring, answer keys, attempt timing and qualification status must be protected and enforced by trusted server-side services when the admissions platform is built.</p>
      <Link className="button button-gold" href="/apply">Start an application <span aria-hidden="true">→</span></Link>
    </section>
  </main>;
}
