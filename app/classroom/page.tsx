import type { Metadata } from "next";
import Link from "next/link";
import { createAdminClient } from "../../lib/supabase/admin";
import { createClient } from "../../lib/supabase/server";

export const metadata: Metadata = { title: "Student classroom" };

const modules = [
  ["01", "Teaching setup and equipment", "Week 1", "Prepare your teaching space, equipment, internet and lighting."],
  ["02", "English and teaching foundations", "Weeks 1–3", "Build your language knowledge and core teaching skills."],
  ["03", "Your introduction video", "Week 4", "Plan and record a confident introduction for employers."],
  ["04", "Build your ESL CV", "Week 4", "Prepare and tailor two clear CVs for teaching roles."],
  ["05", "Practical platform training", "Weeks 5–6", "Practise teaching with online classroom platforms."],
  ["06", "Get ready for the job", "Weeks 7–8", "Prepare applications, interviews and your career plan."],
];

export default async function ClassroomPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <Gate title="Log in to open your classroom" text="Your learning space is available to enrolled students. Log in with the account used for your application." action="Log in" href="/login" />;

  try {
    const admin = createAdminClient();
    const { data: enrolment, error: enrolmentError } = await admin
      .from("student_enrolments")
      .select("id")
      .eq("student_id", user.id)
      .not("payment_verified_at", "is", null)
      .maybeSingle();
    if (enrolmentError) throw enrolmentError;
    if (!enrolment) return <Gate title="Your course enrolment is not confirmed yet" text="After your programme payment is verified, you can take the English checkpoint and open your learning modules." action="View enrolment steps" href="/admissions" />;

    const { data: passedAttempt, error: attemptError } = await admin
      .from("readiness_attempts")
      .select("score, pass_mark, submitted_at")
      .eq("student_id", user.id)
      .eq("status", "submitted")
      .eq("passed", true)
      .order("submitted_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (attemptError) throw attemptError;
    if (!passedAttempt) return <Gate title="Complete the English checkpoint to continue" text="This is the first required learning step after enrolment. You can take the optional 60-minute preparation class first, or go straight to the checkpoint. A score of 30/50 opens the module pathway." action="Go to the English checkpoint" href="/readiness-check" secondaryAction="Open the optional preparation class" secondaryHref="/preparation" />;

    return <main>
      <section className="page-hero"><span className="eyebrow"><span /> MYEXPERT STUDENT CLASSROOM</span><h1>Your learning pathway is open.</h1><p>You passed the English checkpoint with {passedAttempt.score}/50. Continue through the six modules in order and return to this page whenever you are ready.</p></section>
      <section className="page-content page-wrap">
        <div className="classroom-status"><span className="section-label">COURSE PROGRESS</span><strong>Checkpoint passed · {passedAttempt.score}/{passedAttempt.pass_mark}</strong></div>
        <div className="classroom-grid">{modules.map(([number, title, week, description]) => <article className="classroom-card" key={number}><span className="module-number">{number}</span><span className="module-week">{week}</span><h2>{title}</h2><p>{description}</p>{number === "01" ? <Link className="button button-gold" href="/classroom/module-1">Start Module 1 <span aria-hidden="true">→</span></Link> : <span className="classroom-coming">Module lessons are being prepared</span>}</article>)}</div>
        <div className="notice">Your checkpoint result is saved. Module 1 now includes guided lessons and saved progress; the remaining module lessons and tutor feedback will be added in later stages.</div>
      </section>
    </main>;
  } catch {
    return <Gate title="We could not load your classroom" text="Please try again in a little while. Your checkpoint result and enrolment are not changed." action="Try again" href="/classroom" />;
  }
}

function Gate({ title, text, action, href, secondaryAction, secondaryHref }: { title: string; text: string; action: string; href: string; secondaryAction?: string; secondaryHref?: string }) {
  return <main><section className="page-hero"><span className="eyebrow"><span /> MYEXPERT STUDENT CLASSROOM</span><h1>{title}.</h1><p>{text}</p><div className="hero-actions"><Link className="button button-gold" href={href}>{action} <span aria-hidden="true">→</span></Link>{secondaryAction && secondaryHref && <Link className="button button-quiet" href={secondaryHref}>{secondaryAction}</Link>}</div></section></main>;
}
