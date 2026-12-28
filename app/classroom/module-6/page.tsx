import type { Metadata } from "next";
import Link from "next/link";
import { CourseModuleView } from "../../../components/course-module";
import { laterModules } from "../../../lib/later-module-content";
import { createClient } from "../../../lib/supabase/server";

export const metadata: Metadata = { title: "Module 6 · Getting the job" };
export default async function ModuleSixPage() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); const module = laterModules["6"];
  return <main><section className="page-hero"><span className="eyebrow"><span /> MODULE 06 · {module.week.toUpperCase()}</span><h1>Get ready for the job.</h1><p>{module.summary} {user ? "Your progress can be saved to your account." : "Preview the lessons freely; sign in if you want progress saved."}</p></section><section className="page-content page-wrap"><CourseModuleView module={module} previewMode={!user}/><p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p></section></main>;
}
