import type { Metadata } from "next";
import Link from "next/link";
import { ModuleTwo } from "../../../components/module-two";
import { PublishedModuleContent } from "../../../components/published-module-content";
import { getPublishedCurriculum } from "../../../lib/published-curriculum.server";
import { createClient } from "../../../lib/supabase/server";

export const metadata: Metadata = { title: "Module 2 · English proficiency and teaching foundations" };

export default async function ModuleTwoPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { modules } = await getPublishedCurriculum();
  const managed = modules.find((module) => module.position === 2) ?? null;
  return <main>
    <section className="page-hero"><span className="eyebrow"><span /> MODULE 02 · WEEKS 1–3</span><h1>{managed?.title ?? "English proficiency and teaching foundations"}.</h1><p>{managed?.summary || "Explore grammar, pronunciation, the four language skills, lesson planning, and online classroom management. Six interactive lessons help you turn language knowledge into clear teaching decisions."} {user ? "Your progress can be saved to your account." : "Preview the lessons freely; sign in if you want progress saved."}</p></section>
    <section className="page-content page-wrap"><ModuleTwo previewMode={!user} /><PublishedModuleContent module={managed} /><p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p></section>
  </main>;
}
