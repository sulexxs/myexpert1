import type { Metadata } from "next";
import Link from "next/link";
import { ApplicationForm } from "../../components/application-form";
import { PaymentButton } from "../../components/payment-button";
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
          Create an applicant account and submit your details. After verified payment, you can take an optional English preparation class or go directly to the required course check.
        </PageIntro>
        <section className="page-content page-wrap content-narrow">
          <div className="status-panel">
            <h2>Start with your applicant account</h2>
            <p>Create an account and confirm your email to continue. Then complete your application details. After enrolment and verified payment, you can take the optional 60-minute preparation class before the required English readiness check.</p>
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
      Complete your application before moving to payment. Save a draft to return later, or submit these details when you are ready.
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

  const { data: enrolment } = application?.status === "submitted"
    ? await supabase.from("student_enrolments").select("id").eq("student_id", user.id).eq("programme_id", programme.id).maybeSingle()
    : { data: null };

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
          {application?.status === "submitted" && (
            <div className="payment-panel">
              {enrolment ? (
                <div className="status-panel application-confirmation" role="status">
                  <span className="section-label">PAYMENT CONFIRMED</span>
                  <h2>You’re enrolled.</h2>
                  <p>Your ₦20,000 payment has been verified. We’ll continue setting up your learning classroom and English readiness check.</p>
                </div>
              ) : (
                <>
                  <span className="section-label">NEXT · PROGRAMME PAYMENT</span>
                  <h2>Secure your course access.</h2>
                  <p>Pay the ₦20,000 programme fee through Paystack. We verify the payment before recording your enrolment.</p>
                  <PaymentButton applicationId={application.id} />
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
