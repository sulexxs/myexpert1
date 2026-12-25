import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "About MyExpert" };
export default function AboutPage() {
  return <main><PageIntro label="ABOUT MYEXPERT" title="Preparing confident, capable online English teachers.">MyExpert is an international online ESL teacher training academy built around practical preparation and accessible, self-paced learning.</PageIntro>
    <section className="page-content page-wrap content-narrow"><h2>Our approach</h2><p>We connect core English and teaching foundations with practical assignments, tutor feedback and career preparation. The programme is designed for a global online learning environment, with learning delivered in English.</p><h2>Learn. Teach. Inspire. Go Global.</h2><p>This tagline describes the learner’s journey from building a foundation to preparing for an international online classroom.</p><Link className="button button-gold" href="/programme">Explore the programme <span aria-hidden="true">→</span></Link></section>
  </main>;
}
