import type { Metadata } from "next";
import Link from "next/link";
import { CourseWelcome } from "../../components/course-welcome";

export const metadata: Metadata = { title: "Course preview" };

const modules = [
  ["01", "Teaching setup and equipment", "Week 1", "Prepare your teaching space, equipment, internet and lighting."],
  ["02", "English and teaching foundations", "Weeks 1–3", "Build your language knowledge and core teaching skills."],
  ["03", "Your introduction video", "Week 4", "Plan and record a confident introduction for employers."],
  ["04", "Build your ESL CV", "Week 4", "Prepare and tailor two clear CVs for teaching roles."],
  ["05", "Practical platform training", "Weeks 5–6", "Practise teaching with online classroom platforms."],
  ["06", "Get ready for the job", "Weeks 7–8", "Prepare applications, interviews and your career plan."],
];

export default function ClassroomPage() {
    return <main>
      <section className="page-hero"><span className="eyebrow"><span /> MYEXPERT COURSE PREVIEW</span><h1>Explore the learning pathway.</h1><p>The course preview is currently open to everyone. You can view available learning materials without payment or an English checkpoint.</p><div className="hero-actions"><Link className="button button-gold" href="/readiness-check">Try the English checkpoint <span aria-hidden="true">→</span></Link><Link className="button button-quiet" href="/preparation">Open the preparation class</Link></div></section>
      <section className="page-content page-wrap">
        <div className="notice"><strong>Free preview:</strong> Payment is paused while the course is being developed. Sign in if you want lesson progress saved to your account.</div>
        <CourseWelcome />
        <div className="classroom-grid">{modules.map(([number, title, week, description]) => <article className="classroom-card" key={number}><span className="module-number">{number}</span><span className="module-week">{week}</span><h2>{title}</h2><p>{description}</p>{number === "01" ? <Link className="button button-gold" href="/classroom/module-1">Start Module 1 <span aria-hidden="true">→</span></Link> : number === "02" ? <Link className="button button-gold" href="/classroom/module-2">Start Module 2 <span aria-hidden="true">→</span></Link> : <span className="classroom-coming">Module lessons are being prepared</span>}</article>)}</div>
        <div className="notice">Modules 1 and 2, the preparation class and the English checkpoint are available to preview. Modules 3–6 are outlines and their lessons will be added in later stages.</div>
      </section>
    </main>;
}
