import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Apply for admission" };
export default function ApplyPage() {
  return <main><PageIntro label="APPLY FOR ADMISSION" title="Your application begins with a secure account.">The admissions journey starts with an applicant account and application, followed by the English proficiency examination.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="status-panel"><h2>Start with your applicant account</h2><p>Create an account to begin. You’ll confirm your email before continuing. Your English entrance examination and full application form are the next stages of the portal.</p><div className="auth-actions"><Link className="button button-gold" href="/register?next=%2Fapply">Create an account <span aria-hidden="true">→</span></Link><Link className="button button-quiet" href="/login?next=%2Fapply">I already have an account</Link></div></div></section>
  </main>;
}
