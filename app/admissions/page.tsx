import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Admissions" };
const steps = [
  ["Apply online", "Create an account and submit your applicant details and education background."],
  ["Pay the programme fee", "Review the fee and complete payment. Verified payment unlocks access to the course."],
  ["Prepare if you want, then take the English check", "After payment, you can take an optional 60-minute preparation class or go straight to the required 50-question check. Score at least 30 out of 50 to unlock the teaching modules."],
  ["Continue through the modules", "Study the lessons, complete assessments and submit practical teaching work at your own pace."],
];
export default function AdmissionsPage() {
  return <main><PageIntro label="ADMISSIONS" title="Join the programme and begin learning.">The English test is part of the course. It is completed after payment and checks readiness to move into the teaching modules; it does not decide admission.</PageIntro>
    <section className="page-content page-wrap content-narrow"><h2>How enrolment works</h2><div className="step-list">{steps.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      <h2>English preparation and readiness check</h2><table className="info-table"><tbody><tr><th>Optional preparation class</th><td>60 minutes of guided English review. Students may skip it and go directly to the check.</td></tr><tr><th>Questions per attempt</th><td>50 multiple-choice questions</td></tr><tr><th>Answer choices</th><td>Four choices, one correct answer</td></tr><tr><th>Recommended test duration</th><td>60 minutes</td></tr><tr><th>Pass mark</th><td>30/50 (60%) to unlock the teaching modules</td></tr><tr><th>Retake rules</th><td>At least 12 hours between attempts, with a maximum of two attempts in any rolling 24-hour period</td></tr><tr><th>Question selection</th><td>Balanced question categories and difficulty, with questions and answer options shuffled</td></tr></tbody></table>
      <div className="notice">Payment unlocks course access. The preparation class is optional; the English readiness check is required before the teaching modules. Passing it unlocks those modules. This is a course checkpoint, not an admissions decision or a teaching certificate.</div>
      <p>The course portal, payment verification, assessment attempts and module access controls are still being built. Payment and exam results will be checked by trusted server-side services.</p>
      <Link className="button button-gold" href="/apply">Start an application <span aria-hidden="true">→</span></Link>
    </section>
  </main>;
}
