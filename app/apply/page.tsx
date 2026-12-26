import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Apply for admission" };
export default function ApplyPage() {
  return <main><PageIntro label="APPLY FOR ADMISSION" title="Your application begins with a secure account.">Create an applicant account and submit your details. After verified payment, you can take an optional English preparation class or go directly to the required course check.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="status-panel"><h2>Start with your applicant account</h2><p>Create an account and confirm your email to continue. The next stages are your application, programme payment and course access. Then choose whether to take the optional 60-minute preparation class before the required English readiness check.</p><div className="auth-actions"><Link className="button button-gold" href="/register?next=%2Fapply">Create an account <span aria-hidden="true">→</span></Link><Link className="button button-quiet" href="/login?next=%2Fapply">I already have an account</Link></div></div></section>
  </main>;
}
