import type { Metadata } from "next";
import Link from "next/link";
import { CourseModuleView } from "../../../components/course-module";
import { laterModules } from "../../../lib/later-module-content";
import { createClient } from "../../../lib/supabase/server";

export const metadata: Metadata = { title: "Module 5 · Practical platform training" };
export default async function ModuleFivePage() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); const module = laterModules["5"];
  return <main><section className="page-hero"><span className="eyebrow"><span /> MODULE 05 · {module.week.toUpperCase()}</span><h1>Practise online teaching platforms.</h1><p>{module.summary} {user ? "Your progress can be saved to your account." : "Preview the lessons freely; sign in if you want progress saved."}</p></section><section className="page-content page-wrap"><CourseModuleView module={module} previewMode={!user}/><p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p></section></main>;
}
