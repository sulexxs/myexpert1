import type { Metadata } from "next";
import Link from "next/link";
import { CourseModuleView } from "../../../components/course-module";
import { PublishedModuleContent } from "../../../components/published-module-content";
import { laterModules } from "../../../lib/later-module-content";
import { getPublishedCurriculum } from "../../../lib/published-curriculum.server";
import { createClient } from "../../../lib/supabase/server";

export const metadata: Metadata = { title: "Module 5 · Getting the job" };
export default async function ModuleFivePage() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); const module = { ...laterModules["6"], number: "5" as const }; const { modules } = await getPublishedCurriculum(); const managed = modules.find((item) => item.position === 6) ?? null;
  return <main><section className="page-hero"><span className="eyebrow"><span /> MODULE 05 · {module.week.toUpperCase()}</span><h1>{managed?.title ?? "Get ready for the job"}.</h1><p>{managed?.summary || module.summary} {user ? "Your progress can be saved to your account." : "Preview the lessons freely; sign in if you want progress saved."}</p></section><section className="page-content page-wrap"><CourseModuleView module={module} previewMode={!user}/><PublishedModuleContent module={managed}/><p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p></section></main>;
}
