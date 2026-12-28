import type { Metadata } from "next";
import Link from "next/link";
import { ModuleOne } from "../../../components/module-one";
import { createClient } from "../../../lib/supabase/server";
import { hasActiveCourseAccess } from "../../../lib/classroom-access.server";

export const metadata: Metadata = { title: "Module 1 · Teaching setup and equipment" };

export default async function ModuleOnePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <Gate title="Log in to open Module 1" text="Your lessons and saved progress are available to enrolled students." href="/login" action="Log in" />;

  try {
    if (!(await hasActiveCourseAccess(user.id))) return <Gate title="Your classroom is not open yet" text="Verified course enrolment and a passing English checkpoint are required before Module 1." href="/classroom" action="Return to my classroom" />;
  } catch {
    return <Gate title="We could not load Module 1" text="Please try again in a little while. Your saved lesson progress has not been changed." href="/classroom/module-1" action="Try again" />;
  }

  return <main>
    <section className="page-hero"><span className="eyebrow"><span /> MODULE 01 · WEEK 1</span><h1>Teaching setup and equipment.</h1><p>Prepare a reliable, welcoming space for online English lessons. Work through five short lessons with practice activities and saved progress.</p></section>
    <section className="page-content page-wrap">
      <ModuleOne />
      <p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p>
    </section>
  </main>;
}

function Gate({ title, text, href, action }: { title: string; text: string; href: string; action: string }) {
  return <main><section className="page-hero"><span className="eyebrow"><span /> MYEXPERT STUDENT CLASSROOM</span><h1>{title}.</h1><p>{text}</p><Link className="button button-gold" href={href}>{action} <span aria-hidden="true">→</span></Link></section></main>;
}
