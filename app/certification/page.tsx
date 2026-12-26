import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Certification" };
export default function CertificationPage() {
  return <main><PageIntro label="CERTIFICATION" title="A completion certificate earned through practical work.">MyExpert plans to issue its own Certificate of Completion to graduates who meet the programme’s academic and practical requirements.</PageIntro>
    <section className="page-content page-wrap content-narrow"><h2>What graduation requires</h2><ul><li>Complete enrolment and pass the English readiness checkpoint at the start of the course.</li><li>Complete all six curriculum modules.</li><li>Submit all compulsory assignments.</li><li>Pass the configured assessments.</li><li>Complete all three practical teaching demonstrations and meet the required grading standard.</li></ul>
      <h2>Certificate verification</h2><p>The planned certificate system will assign each certificate a unique reference and provide a public verification page. Certificate eligibility will be calculated from recorded learning and assessment completion.</p>
      <div className="notice">The MyExpert Certificate of Completion is an academy-issued record of programme completion. It is not an externally accredited TEFL/TESOL qualification. Any future accredited qualification would require a separate, confirmed provider partnership.</div>
      <Link className="button button-gold" href="/curriculum">Review the curriculum <span aria-hidden="true">→</span></Link>
    </section>
  </main>;
}
