import type { Metadata } from "next";
import Link from "next/link";
import { ReadinessCheck } from "../../components/readiness-check";

export const metadata: Metadata = { title: "English readiness checkpoint" };

export default function ReadinessCheckPage() {
  return <main>
    <section className="page-hero">
      <span className="eyebrow"><span /> REQUIRED COURSE CHECKPOINT · 50 QUESTIONS · 30/50 TO PASS</span>
      <h1>Show your English readiness.</h1>
      <p>This checkpoint helps you practise the English foundations needed for the teaching modules. It is part of learning and does not decide admission.</p>
    </section>
    <section className="page-content page-wrap content-narrow">
      <div className="notice"><strong>Choose your path:</strong> use the <Link href="/preparation">optional 60-minute preparation class</Link>, or skip it and start the checkpoint directly. The checkpoint is free during the current course preview. Sign in to save your attempt.</div>
      <ReadinessCheck />
      <p className="prep-back-link"><Link className="underlined-link" href="/curriculum">Back to the full curriculum <span aria-hidden="true">→</span></Link></p>
    </section>
  </main>;
}
