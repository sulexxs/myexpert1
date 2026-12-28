import type { Metadata } from "next";
import Link from "next/link";
import { PreparationClass } from "../../components/preparation-class";

export const metadata: Metadata = { title: "English preparation class" };

export default function PreparationPage() {
  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow"><span /> OPTIONAL PRE-LEARNING · 60 MINUTES</span>
        <h1>Build confidence before your English checkpoint.</h1>
        <p>Six short, guided lessons help you practise test strategies, grammar, vocabulary and reading. Take the class first or skip straight to the required checkpoint when course access is available.</p>
      </section>
      <section className="page-content page-wrap">
        <div className="notice prep-preview-note"><strong>Class preview:</strong> This interactive sample is available while the paid course access and saved progress are being connected.</div>
        <PreparationClass />
        <p className="prep-back-link"><Link className="underlined-link" href="/curriculum">Back to the full curriculum <span aria-hidden="true">→</span></Link></p>
      </section>
    </main>
  );
}
