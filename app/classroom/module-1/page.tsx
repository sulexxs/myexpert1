import type { Metadata } from "next";
import Link from "next/link";
import { ModuleOne } from "../../../components/module-one";
import { PublishedModuleContent } from "../../../components/published-module-content";
import { getPublishedCurriculum } from "../../../lib/published-curriculum.server";
import { createClient } from "../../../lib/supabase/server";

export const metadata: Metadata = { title: "Module 1 · Teaching setup and equipment" };

export default async function ModuleOnePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { modules } = await getPublishedCurriculum();
  const managed = modules.find((module) => module.position === 1) ?? null;

  return <main>
    <section className="page-hero"><span className="eyebrow"><span /> MODULE 01 · WEEK 1</span><h1>{managed?.title ?? "Teaching setup and equipment"}.</h1><p>{managed?.summary || "Prepare a reliable, welcoming space for online English lessons. Work through five short lessons with practice activities."} {user ? "Your progress can be saved to your account." : "Preview it freely; sign in if you want progress saved."}</p></section>
    <section className="page-content page-wrap">
      <section className="module-one-intro-video" aria-labelledby="module-one-intro-heading">
        <span className="section-label">MODULE 1 INTRODUCTION</span>
        <h2 id="module-one-intro-heading">Before you begin</h2>
        <p>Watch this short introduction, then work through the five lessons in order.</p>
        <video controls playsInline preload="metadata" aria-label="Introduction video for Module 1: Teaching setup and equipment">
          <source src="/videos/module-1-introduction.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </section>
      <ModuleOne previewMode={!user} />
      <PublishedModuleContent module={managed} />
      <p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p>
    </section>
  </main>;
}
