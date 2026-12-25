import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Career pathways" };
export default function CareersPage() {
  return <main><PageIntro label="CAREER PREPARATION" title="Prepare for opportunities in online English teaching.">The final modules help students present their skills, practise online teaching and prepare for applications and interviews.</PageIntro>
    <section className="page-content page-wrap content-narrow"><h2>Skills for the next step</h2><div className="content-grid"><article className="content-card"><h3>Present your experience</h3><p>Prepare two role-specific CV versions and a professional introduction video.</p></article><article className="content-card"><h3>Practise online teaching</h3><p>Complete three demonstration lessons using online classroom platforms.</p></article><article className="content-card"><h3>Get ready to apply</h3><p>Learn application and interview practices, and prepare for common hiring steps.</p></article><article className="content-card"><h3>Understand the work</h3><p>Explore contracts, payment awareness and ongoing career development.</p></article></div><div className="notice">Completing MyExpert training or receiving its completion certificate does not guarantee employment. Hiring decisions are made by individual employers.</div><Link className="button button-gold" href="/curriculum">See the full curriculum <span aria-hidden="true">→</span></Link></section>
  </main>;
}
