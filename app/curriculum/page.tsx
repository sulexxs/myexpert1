import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Curriculum" };
const modules = [
  ["01","Teaching Setup and Equipment","Week 1","Equipment, internet, power, lighting and a suitable home teaching environment.","Setup checklist, photos and a test recording"],
  ["02","English Proficiency and Teaching Foundations","Weeks 1–3","Grammar, phonology, the four language skills, lesson planning and classroom management.","Grammar and phonology test, plus a lesson plan"],
  ["03","Introduction Video","Week 4","Presentation, delivery, technical quality and personal branding for online teaching.","A one to two minute introduction video"],
  ["04","CV Creation","Week 4","ESL CV writing, templates, proofreading and tailoring an application to a role.","Two tailored CV versions"],
  ["05","Practical Platform Training","Weeks 5–6","ClassIn, Zoom and Google Meet, followed by guided teaching practice.","Three 20-minute demonstration lessons"],
  ["06","Getting the Job","Weeks 7–8","Applications, interviews, contracts, payment awareness and career development.","Three job applications and a mock interview"],
];
export default function CurriculumPage() {
  return <main><PageIntro label="THE CURRICULUM" title="A practical pathway, from setup to your first teaching role.">Six modules form an eight-week learning pathway. Each module will be broken into shorter interactive lessons with practice and feedback, alongside compulsory assignments and practical assessments.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="notice"><strong>Before Module 1:</strong> After payment, students may take an optional 60-minute English preparation class or go straight to the required readiness check. Passing the check unlocks the six teaching modules. It is part of the course, not an admissions exam.</div><div className="hero-actions"><Link className="button button-gold" href="/preparation">Preview the English preparation class <span aria-hidden="true">→</span></Link><Link className="button button-quiet" href="/readiness-check">Open the English checkpoint <span aria-hidden="true">→</span></Link></div><div className="content-grid">{modules.map(([number,title,week,content,assessment])=><article className="content-card" key={number}><span className="feature-number">{number} · {week}</span><h3>{title}</h3><p>{content}</p><p><strong>Main assessment</strong><br/>{assessment}</p></article>)}</div>
      <h2>Learning and assessment</h2><p>Lessons will be divided into small steps with interactive explanations, knowledge checks, practice activities and feedback so students can learn while they progress. Students can pause and resume lessons, revisit completed material and submit practical work online. Tutors review demonstrations and provide feedback. Modules 1 and 2 may progress together, with prerequisites used where a lesson or assessment depends on earlier work.</p>
      <div className="notice">The programme awards a MyExpert Certificate of Completion. It is not represented as an externally accredited TEFL or TESOL qualification.</div>
      <Link className="button button-gold" href="/admissions">See how enrolment works <span aria-hidden="true">→</span></Link>
    </section>
  </main>;
}
