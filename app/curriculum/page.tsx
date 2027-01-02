import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Curriculum" };
const modules = [
  ["01","Teaching Setup and Equipment","Week 1","Equipment, internet, power, lighting and a suitable home teaching environment.","Setup checklist, photos and a test recording"],
  ["02","English Proficiency and Teaching Foundations","Weeks 1–3","Grammar, phonology, the four language skills, lesson planning and classroom management.","Grammar and phonology test, plus a lesson plan"],
  ["03","Introduction Video and ESL CV","Week 4","Plan and record a truthful introduction video, then create two tailored ESL CVs. The sample CV is included as a guided sub-module.","A one to two minute introduction video and two tailored CV versions"],
  ["04","Online Teaching Platforms","Weeks 5–6","Detailed platform guides for ClassIn, Zoom, Google Meet and VooV Meeting, with embedded walkthrough videos. Practical teaching demonstrations are completed in Module 5.","Four platform walkthroughs"],
  ["05","Getting the Job","Weeks 7–8","Put the platform knowledge into practice through teaching demonstrations, then prepare applications, interviews, contracts and a career plan.","Three teaching demonstrations, three job applications and a mock interview"],
];
export default function CurriculumPage() {
  return <main><PageIntro label="THE CURRICULUM" title="A practical pathway, from setup to your first teaching role.">Five modules form an eight-week learning pathway. The introduction video and ESL CV work are combined in Module 3. Each module is divided into shorter interactive lessons with practice and feedback, alongside compulsory assignments and practical assessments.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="notice"><strong>Free course preview:</strong> Everyone can explore all five modules without payment. The English readiness check is part of learning, not an admissions exam; it does not block access to the classroom modules during this preview.</div><div className="hero-actions"><Link className="button button-gold" href="/preparation">Open the English preparation class <span aria-hidden="true">→</span></Link><Link className="button button-quiet" href="/readiness-check">Open the English checkpoint <span aria-hidden="true">→</span></Link></div><div className="content-grid">{modules.map(([number,title,week,content,assessment])=><article className="content-card" key={number}><span className="feature-number">{number} · {week}</span><h3>{title}</h3><p>{content}</p><p><strong>Main assessment</strong><br/>{assessment}</p></article>)}</div>
      <h2>Learning and assessment</h2><p>Lessons will be divided into small steps with interactive explanations, knowledge checks, practice activities and feedback so students can learn while they progress. Students can pause and resume lessons, revisit completed material and submit practical work online. Tutors review demonstrations and provide feedback. Modules 1 and 2 may progress together, with prerequisites used where a lesson or assessment depends on earlier work.</p>
      <div className="notice">The programme awards a MyExpert Certificate of Completion. It is not represented as an externally accredited TEFL or TESOL qualification.</div>
      <Link className="button button-gold" href="/admissions">See how enrolment works <span aria-hidden="true">→</span></Link>
    </section>
  </main>;
}
