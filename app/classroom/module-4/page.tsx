import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CourseModuleView } from "../../../components/course-module";
import { PublishedModuleContent } from "../../../components/published-module-content";
import { laterModules } from "../../../lib/later-module-content";
import { getPublishedCurriculum } from "../../../lib/published-curriculum.server";
import { createClient } from "../../../lib/supabase/server";

export const metadata: Metadata = { title: "Module 4 · ESL CV creation" };
export default async function ModuleFourPage() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); const module = laterModules["4"]; const { modules } = await getPublishedCurriculum(); const managed = modules.find((item) => item.position === 4) ?? null;
  return <main><section className="page-hero"><span className="eyebrow"><span /> MODULE 04 · {module.week.toUpperCase()}</span><h1>{managed?.title ?? "Build your ESL CV"}.</h1><p>{managed?.summary || module.summary} Build on your introduction video from Module 3 by presenting the same truthful experience clearly in your CV. {user ? "Your progress can be saved to your account." : "Preview the lessons freely; sign in if you want progress saved."}</p></section><section className="page-content page-wrap"><CourseModuleView module={module} previewMode={!user}/><section className="content-card" aria-labelledby="redacted-cv-heading"><span className="section-label">MODULE 04 · ANONYMIZED EXAMPLE</span><h2 id="redacted-cv-heading">Study a real-world ESL CV layout.</h2><p>This example shows how teaching experience, education, skills and achievements can be organised on one page. The candidate’s name, contact details, location and reference details are blurred for privacy. Use it to study structure and evidence; do not copy the person’s wording or claim their experience.</p><figure style={{ margin: "1.5rem 0 0", border: "1px solid var(--line, #dedbd3)", background: "#fff", padding: "clamp(0.5rem, 2vw, 1rem)" }}><Image src="/images/module-4-redacted-cv-example.png" alt="An ESL teacher CV example with the candidate name, contact information, location and referee details blurred" width={1042} height={1509} sizes="(max-width: 760px) 100vw, 760px" style={{ width: "100%", height: "auto", display: "block" }}/><figcaption style={{ paddingTop: ".75rem", color: "#506078", fontSize: ".9rem" }}>Use this as a layout example. Replace every detail with your own accurate, relevant experience.</figcaption></figure></section><PublishedModuleContent module={managed}/><p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p></section></main>;
}
