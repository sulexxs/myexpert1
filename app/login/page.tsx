import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Log in" };
export default function LoginPage() {
  return <main><PageIntro label="MYEXPERT LEARNER SPACE" title="Your learning dashboard is on its way.">Applicant and student accounts will be available when authentication and account services are configured.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="status-panel"><h2>Account access is in development</h2><p>This preview does not have login or account storage enabled.</p><Link className="button button-gold" href="/admissions">Explore admissions <span aria-hidden="true">→</span></Link></div></section>
  </main>;
}
