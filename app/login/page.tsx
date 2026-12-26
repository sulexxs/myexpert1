import type { Metadata } from "next";
import { AuthForm } from "../../components/auth-form";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Log in" };
export default function LoginPage() {
  return <main><PageIntro label="MYEXPERT APPLICANT SPACE" title="Welcome back.">Log in to continue your MyExpert admissions journey.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="status-panel auth-panel"><h2>Log in to your account</h2><AuthForm mode="login" /></div></section>
  </main>;
}
