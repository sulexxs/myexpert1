import type { Metadata } from "next";
import Link from "next/link";
import { ModuleOne } from "../../../components/module-one";
import { createClient } from "../../../lib/supabase/server";

export const metadata: Metadata = { title: "Module 1 · Teaching setup and equipment" };

export default async function ModuleOnePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return <main>
    <section className="page-hero"><span className="eyebrow"><span /> MODULE 01 · WEEK 1</span><h1>Teaching setup and equipment.</h1><p>Prepare a reliable, welcoming space for online English lessons. Work through five short lessons with practice activities. {user ? "Your progress can be saved to your account." : "Preview it freely; sign in if you want progress saved."}</p></section>
    <section className="page-content page-wrap">
      <ModuleOne previewMode={!user} />
      <p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p>
    </section>
  </main>;
}
