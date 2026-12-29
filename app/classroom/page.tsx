import type { Metadata } from "next";
import Link from "next/link";
import { CourseWelcome } from "../../components/course-welcome";
import { getPublishedCurriculum } from "../../lib/published-curriculum.server";

export const metadata: Metadata = { title: "Course preview" };

const modules = [
  ["01", "Teaching setup and equipment", "Week 1", "Prepare your teaching space, equipment, internet and lighting."],
  ["02", "English and teaching foundations", "Weeks 1–3", "Build your language knowledge and core teaching skills."],
  ["03", "Your introduction video", "Week 4", "Plan and record a confident introduction for employers."],
  ["04", "Build your ESL CV", "Week 4", "Prepare and tailor two clear CVs for teaching roles."],
  ["05", "Practical platform training", "Weeks 5–6", "Practise teaching with online classroom platforms."],
  ["06", "Get ready for the job", "Weeks 7–8", "Prepare applications, interviews and your career plan."],
];

export default async function ClassroomPage() {
    const { modules: publishedModules } = await getPublishedCurriculum();
    const classroomModules = modules.map(([number, title, week, description]) => {
      const managed = publishedModules.find((item) => item.position === Number(number));
      const managedWeek = managed ? managed.start_week === managed.end_week ? `Week ${managed.start_week}` : `Weeks ${managed.start_week}–${managed.end_week}` : week;
      return [number, managed?.title ?? title, managedWeek, managed?.summary ?? description] as const;
    });
    return <main>
      <section className="page-hero"><span className="eyebrow"><span /> MYEXPERT COURSE PREVIEW</span><h1>Explore the learning pathway.</h1><p>The course preview is currently open to everyone. You can view available learning materials without payment or an English checkpoint.</p><div className="hero-actions"><Link className="button button-gold" href="/readiness-check">Try the English checkpoint <span aria-hidden="true">→</span></Link><Link className="button button-quiet" href="/preparation">Open the preparation class</Link></div></section>
      <section className="page-content page-wrap">
        <div className="notice"><strong>Free preview:</strong> Payment is paused while the course is being developed. Sign in if you want lesson progress saved to your account.</div>
        <CourseWelcome />
        <div className="classroom-grid">{classroomModules.map(([number, title, week, description]) => <article className="classroom-card" key={number}><span className="module-number">{number}</span><span className="module-week">{week}</span><h2>{title}</h2><p>{description}</p><Link className="button button-gold" href={`/classroom/module-${Number(number)}`}>Start Module {Number(number)} <span aria-hidden="true">→</span></Link></article>)}</div>
        <div className="notice">All six modules, the preparation class and the English checkpoint are open to preview. Students can submit practice work in the assignment centre and read tutor feedback. Final completion rubrics and certificate generation are a later development stage.</div>
        <div className="hero-actions"><Link className="button button-gold" href="/assignments">Open the assignment centre <span aria-hidden="true">→</span></Link></div>
      </section>
    </main>;
}
