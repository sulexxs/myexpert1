import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Apply for admission" };
export default function ApplyPage() {
  return <main><PageIntro label="APPLY FOR ADMISSION" title="Your application begins with a secure account.">The admissions journey starts with an applicant account and application, followed by the English proficiency examination.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="status-panel"><h2>The application portal is in development</h2><p>Account creation, applicant records and document handling need secure backend services. Those services are not connected yet, so this page does not collect or store personal application information.</p><Link className="button button-gold" href="/admissions">Review admission requirements <span aria-hidden="true">→</span></Link></div></section>
  </main>;
}
