import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "The programme" };
export default function ProgrammePage() {
  return <main><PageIntro label="THE MYEXPERT PROGRAMME" title="Prepare for the real work of teaching English online.">An eight-week professional training pathway for aspiring online English teachers, designed for self-paced study and practical skill building.</PageIntro>
    <section className="page-content page-wrap content-narrow">
      <h2>A professional learning experience</h2><p>MyExpert combines short interactive lessons, independent study, practical assignments and tutor review. The curriculum is organised across eight weeks, while students move through lessons at their own pace. Practice activities and assessment milestones help learners build skills as they progress.</p>
      <div className="content-grid"><article className="content-card"><h3>Learn on demand</h3><p>Short lessons and resources are available when you are ready to study. Pause, resume, practise and revisit learning as needed.</p></article><article className="content-card"><h3>Put learning into practice</h3><p>Complete teaching demonstrations, create professional materials and receive feedback on your submissions.</p></article></div>
      <h2>What the programme covers</h2><p>The six modules move from setting up your teaching environment through English foundations and practical teaching, then into career preparation.</p>
      <div className="notice">Modules 1 and 2 can run concurrently. Lesson and assessment prerequisites will guide progress without forcing every module into a rigid sequence.</div>
      <h2>Free course preview</h2><p>All six modules, the assignment centre, the optional 60-minute English preparation class, and the 50-question readiness check are open to explore without payment. Signed-in students can submit work and receive tutor feedback. The English check is a learning checkpoint rather than an admissions decision. Payment gates and certificate workflows will be completed in a later stage.</p>
      <h2>Programme completion</h2><p>Graduation requires completion of all six modules, required assignments and assessments, and all three practical teaching demonstrations. Successful graduates are eligible for a verifiable MyExpert Certificate of Completion.</p>
      <Link className="button button-gold" href="/curriculum">Explore the curriculum <span aria-hidden="true">→</span></Link>
    </section>
  </main>;
}
