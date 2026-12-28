import type { Metadata } from "next";
import Link from "next/link";
import { ApplicationForm } from "../../components/application-form";
import { PageIntro } from "../../components/page-intro";
import { createClient } from "../../lib/supabase/server";

export const metadata: Metadata = { title: "Apply for admission" };

export default async function ApplyPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main>
        <PageIntro label="APPLY FOR ADMISSION" title="Your application begins with a secure account.">
          Create an applicant account and submit your details. The current course preview is free and open to everyone.
        </PageIntro>
        <section className="page-content page-wrap content-narrow">
          <div className="status-panel">
            <h2>Start with your applicant account</h2>
            <p>Create an account and confirm your email if you want to save lesson progress or checkpoint results. You can also preview the available course materials without an account.</p>
            <div className="auth-actions">
              <Link className="button button-gold" href="/register?next=%2Fapply">Create an account <span aria-hidden="true">→</span></Link>
              <Link className="button button-quiet" href="/login?next=%2Fapply">I already have an account</Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const [{ data: profile }, { data: programme, error: programmeError }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
    supabase.from("programmes").select("id, title").eq("slug", "online-esl-teacher-training").eq("is_published", true).maybeSingle(),
  ]);

  const pageIntro = (
    <PageIntro label="ADMISSIONS · APPLICATION DETAILS" title="Tell us about yourself.">
      Complete your application details or save a draft. The course preview is free while the learning materials are being developed.
    </PageIntro>
  );

  if (programmeError || !programme) {
    return (
      <main>
        {pageIntro}
        <section className="page-content page-wrap content-narrow">
          <p className="notice">The application form is not available yet because the MyExpert programme record has not been set up in the database.</p>
        </section>
      </main>
    );
  }

  const { data: application } = await supabase
    .from("applications")
    .select("id, status, country, education_summary, english_background, motivation")
    .eq("applicant_id", user.id)
    .eq("programme_id", programme.id)
    .in("status", ["draft", "submitted"])
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  return (
    <main>
      {pageIntro}
      <section className="page-content page-wrap content-narrow">
        <div className="status-panel auth-panel">
          <span className="section-label">{programme.title}</span>
          <h2>Application details</h2>
          <p>Share a little about your background and goals. You can save a draft and return later.</p>
          <ApplicationForm
            alreadySubmitted={application?.status === "submitted"}
            applicantId={user.id}
            initialDetails={{
              fullName: profile?.full_name ?? (typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : ""),
              country: application?.country ?? "",
              educationSummary: application?.education_summary ?? "",
              englishBackground: application?.english_background ?? "",
              motivation: application?.motivation ?? "",
            }}
            programmeId={programme.id}
          />
          {application?.status === "submitted" && <div className="payment-panel"><span className="section-label">COURSE PREVIEW OPEN</span><h2>Your learning materials are ready to preview.</h2><p>Payment is not required during this development preview. You can open the classroom now.</p><Link className="button button-gold" href="/classroom">Open the classroom <span aria-hidden="true">→</span></Link></div>}
        </div>
      </section>
    </main>
  );
}
