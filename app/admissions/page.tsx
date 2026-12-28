import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Admissions" };
const steps = [
  ["Open the free course preview", "Anyone can view the available learning materials while the programme is being developed."],
  ["Try the English preparation and checkpoint", "Take an optional 60-minute preparation class or go straight to the 50-question check. Sign in to save an attempt and result."],
  ["Explore the course modules", "All six modules are open for preview, with explanations and practice activities. Tutor grading and certificate workflows are still being developed."],
  ["Return when the programme is ready", "Payment and full enrolment requirements will be added after the course content is complete."],
];
export default function AdmissionsPage() {
  return <main><PageIntro label="COURSE PREVIEW" title="Explore MyExpert while it is being developed.">Course previews are currently free and open to everyone. Programme payment requirements will be added when the training materials are ready.</PageIntro>
    <section className="page-content page-wrap content-narrow"><h2>How enrolment works</h2><div className="step-list">{steps.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      <h2>English preparation and readiness check</h2><table className="info-table"><tbody><tr><th>Optional preparation class</th><td>60 minutes of guided English review. You may skip it and go directly to the check.</td></tr><tr><th>Questions per attempt</th><td>50 multiple-choice questions</td></tr><tr><th>Answer choices</th><td>Four choices, one correct answer</td></tr><tr><th>Recommended test duration</th><td>60 minutes</td></tr><tr><th>Pass mark</th><td>30/50 (60%). The checkpoint does not gate the current preview.</td></tr><tr><th>Retake rules</th><td>At least 12 hours between attempts, with a maximum of two attempts in any rolling 24-hour period</td></tr><tr><th>Question selection</th><td>Balanced question categories and difficulty, with questions and answer options shuffled</td></tr></tbody></table>
      <div className="notice">The English check is a learning checkpoint, not an admission decision. During this preview, it does not block access to the classroom modules. Tutor grading and certificate workflows are not yet part of this preview.</div>
      <Link className="button button-gold" href="/classroom">Open the free course preview <span aria-hidden="true">→</span></Link>
    </section>
  </main>;
}
