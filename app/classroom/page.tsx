import type { Metadata } from "next";
import Link from "next/link";
import { CourseWelcome } from "../../components/course-welcome";
import { getPublishedCurriculum } from "../../lib/published-curriculum.server";

export const metadata: Metadata = { title: "Course preview" };

const modules = [
  ["01", "Teaching setup and equipment", "Week 1", "Prepare your teaching space, equipment, internet and lighting.", 1, 1],
  ["02", "English and teaching foundations", "Weeks 1–3", "Build your language knowledge and core teaching skills.", 2, 2],
  ["03", "Introduction Video and ESL CV", "Week 4", "Create a professional introduction video and two tailored ESL CVs.", 3, 3],
  ["04", "Online teaching platforms", "Weeks 5–6", "Learn ClassIn, Zoom, Google Meet and VooV Meeting through detailed guides and videos.", 5, 4],
  ["05", "Get ready for the job", "Weeks 7–8", "Apply your platform knowledge in teaching demonstrations, then prepare applications and interviews.", 6, 5],
];

export default async function ClassroomPage() {
    const { modules: publishedModules } = await getPublishedCurriculum();
    const classroomModules = modules.map(([number, title, week, description, position, route]) => {
      const managed = publishedModules.find((item) => item.position === Number(position ?? number));
      const displayedManaged = number === "04" ? null : managed;
      const managedWeek = displayedManaged ? displayedManaged.start_week === displayedManaged.end_week ? `Week ${displayedManaged.start_week}` : `Weeks ${displayedManaged.start_week}–${displayedManaged.end_week}` : week;
      return [number, displayedManaged?.title ?? title, managedWeek, displayedManaged?.summary ?? description, position, route] as const;
    });
    return <main>
      <section className="page-hero"><span className="eyebrow"><span /> MYEXPERT COURSE PREVIEW</span><h1>Explore the learning pathway.</h1><p>The course preview is currently open to everyone. You can view available learning materials without payment or an English checkpoint.</p><div className="hero-actions"><Link className="button button-gold" href="/readiness-check">Try the English checkpoint <span aria-hidden="true">→</span></Link><Link className="button button-quiet" href="/preparation">Open the preparation class</Link></div></section>
      <section className="page-content page-wrap">
        <div className="notice"><strong>Free preview:</strong> Payment is paused while the course is being developed. Sign in if you want lesson progress saved to your account.</div>
        <CourseWelcome />
        <div className="classroom-grid">{classroomModules.map(([number, title, week, description, , route]) => <article className="classroom-card" key={number}><span className="module-number">{number}</span><span className="module-week">{week}</span><h2>{title}</h2><p>{description}</p><Link className="button button-gold" href={`/classroom/module-${Number(route ?? number)}`}>Start Module {Number(number)} <span aria-hidden="true">→</span></Link></article>)}</div>
        <div className="notice">All five modules, the preparation class and the English checkpoint are open to preview. Students can submit practice work in the assignment centre and read tutor feedback. Final completion rubrics and certificate generation are a later development stage.</div>
        <div className="hero-actions"><Link className="button button-gold" href="/assignments">Open the assignment centre <span aria-hidden="true">→</span></Link></div>
      </section>
    </main>;
}
