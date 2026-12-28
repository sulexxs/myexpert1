import type { Metadata } from "next";
import Link from "next/link";
import { ModuleOne } from "../../../../components/module-one";
import { createClient } from "../../../../lib/supabase/server";

export const metadata: Metadata = { title: "Staff preview · Module 1", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function ModuleOnePreviewPage() {
  if (process.env.VERCEL_ENV !== "preview") return <PreviewMessage title="Preview link unavailable" text="This staff preview is only available on the private Vercel Preview deployment." />;

  const allowedEmail = process.env.MYEXPERT_PREVIEW_EMAIL?.trim().toLowerCase();
  if (!allowedEmail) return <PreviewMessage title="Preview access is not configured" text="The project owner needs to add the staff preview email to the Preview environment." />;

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <PreviewMessage title="Log in to open the staff preview" text="Sign in to the MyExpert account approved for staff preview, then return to this page." action="Log in" href="/login?next=%2Fclassroom%2Fmodule-1%2Fpreview" />;
  if (user.email?.trim().toLowerCase() !== allowedEmail) return <PreviewMessage title="This preview is private" text="Sign in with the MyExpert account approved to review the classroom preview." action="Return to my account" href="/classroom" />;

  return <main>
    <section className="page-hero"><span className="eyebrow"><span /> PRIVATE STAFF PREVIEW · MODULE 01</span><h1>Teaching setup and equipment.</h1><p>Review the interactive Module 1 lessons. This preview does not grant student enrolment or save course progress.</p></section>
    <section className="page-content page-wrap">
      <ModuleOne previewMode />
      <p className="prep-back-link"><Link className="underlined-link" href="/curriculum">Back to the curriculum <span aria-hidden="true">→</span></Link></p>
    </section>
  </main>;
}

function PreviewMessage({ title, text, href, action }: { title: string; text: string; href?: string; action?: string }) {
  return <main><section className="page-hero"><span className="eyebrow"><span /> MYEXPERT STAFF PREVIEW</span><h1>{title}.</h1><p>{text}</p>{href && action && <Link className="button button-gold" href={href}>{action} <span aria-hidden="true">→</span></Link>}</section></main>;
}
