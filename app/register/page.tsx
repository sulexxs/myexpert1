import type { Metadata } from "next";
import { AuthForm } from "../../components/auth-form";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Create an applicant account" };

export default function RegisterPage() {
  return (
    <main>
      <PageIntro label="ADMISSIONS · STEP 1" title="Create your applicant account.">
        Use an email address you can access. We’ll use it to confirm your account and continue your application.
      </PageIntro>
      <section className="page-content page-wrap content-narrow">
        <div className="status-panel auth-panel">
          <h2>Start your MyExpert application</h2>
          <p>Your account is for admission and learning access. Creating an account does not enrol you in the programme or award a certificate.</p>
          <AuthForm mode="register" />
        </div>
      </section>
    </main>
  );
}
