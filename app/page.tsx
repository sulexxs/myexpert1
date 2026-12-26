import Link from "next/link";
import { Icon } from "../components/icon";

const modules = [
  ["01", "Teaching setup & equipment", "Week 1", "Prepare your teaching space, equipment and internet setup."],
  ["02", "English & teaching foundations", "Weeks 1–3", "Strengthen your English knowledge and build core teaching skills."],
  ["03", "Your introduction video", "Week 4", "Create a confident, professional introduction for employers."],
  ["04", "Build your ESL CV", "Week 4", "Prepare two polished CVs for international teaching roles."],
  ["05", "Practical platform training", "Weeks 5–6", "Practise teaching across familiar online classroom platforms."],
  ["06", "Get ready for the job", "Weeks 7–8", "Prepare applications, interviews and the next step in your career."],
];

export default function Home() {
  return <main>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span/> INTERNATIONAL ESL TEACHER TRAINING</div>
        <h1>Teach the world.<br/><em>Inspire a generation.</em></h1>
        <p className="hero-lede">Build the confidence, skills and practical experience to teach English online. Learn at your own pace with a supportive, eight-week professional programme.</p>
        <div className="hero-actions"><Link className="button button-gold" href="/apply">Apply for admission <Icon name="arrow"/></Link><Link className="button button-outline" href="/programme">Explore the programme</Link></div>
        <div className="hero-caption"><span className="caption-rule"/> An online learning experience designed for a global classroom.</div>
      </div>
      <div className="hero-art"><div className="hero-photo"><img src="/images/hero.jpg" alt="Learners collaborating in a university library"/></div><div className="photo-badge"><span className="badge-icon"><Icon name="book" width={21}/></span><span><strong>Learn at your pace</strong><small>A clear path from learner to teacher</small></span></div><span className="hero-index">MYEXPERT · 01</span></div>
    </section>
    <section className="proof-strip" aria-label="Programme at a glance"><div><strong>8 <small>weeks</small></strong><span>A guided professional pathway</span></div><div><strong>06 <small>modules</small></strong><span>From teaching setup to job readiness</span></div><div><strong>30/50</strong><span>First course checkpoint pass mark</span></div><div className="proof-link"><Link href="/admissions">See how enrolment works <Icon name="arrow" width={17}/></Link></div></section>
    <section className="intro-section page-wrap"><div className="section-label">A PROFESSIONAL START</div><div className="intro-grid"><h2>More than a course.<br/><em>A path into teaching.</em></h2><div><p>MyExpert prepares aspiring online English teachers through structured lessons, practical work and clear assessment. You’ll build the foundations, then put them into practice with tutor feedback.</p><Link className="underlined-link" href="/programme">Discover the programme <Icon name="arrow" width={17}/></Link></div></div><div className="feature-row"><article><span className="feature-number">01</span><h3>Learn with direction</h3><p>Follow six focused modules with lessons and resources that show you what comes next.</p></article><article><span className="feature-number">02</span><h3>Practise the real work</h3><p>Build your CV, record your introduction and prepare for online teaching demonstrations.</p></article><article><span className="feature-number">03</span><h3>Grow at your pace</h3><p>Study recorded lessons on demand and return to your learning when you’re ready.</p></article></div></section>
    <section className="curriculum-band"><div className="page-wrap"><div className="curriculum-head"><div><div className="section-label">YOUR EIGHT-WEEK PATHWAY</div><h2>Six modules. <em>One clear direction.</em></h2><p>Build your skills from the first setup checklist to your final career plan.</p></div><Link className="underlined-link" href="/curriculum">View the curriculum <Icon name="arrow" width={17}/></Link></div><div className="module-grid">{modules.map(([number,title,week,description])=><article className="module-card" key={number}><span className="module-number">{number}</span><span className="module-week">{week}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
    <section className="admissions-callout page-wrap"><div className="callout-visual"><img src="/images/development.jpg" alt="A learner working at a computer"/></div><div className="callout-copy"><div className="section-label">YOUR FIRST STEP</div><h2>Ready to begin your training?</h2><p>Apply and complete your programme payment to unlock course access. Your first course checkpoint is the English readiness check, which unlocks the teaching modules when you pass.</p><Link className="button button-gold" href="/admissions">See how enrolment works <Icon name="arrow"/></Link></div></section>
    <section className="quote-band"><div className="quote-mark" aria-hidden="true">“</div><p>Learn. Teach. Inspire. Go Global.</p><span>MYEXPERT · INTERNATIONAL ESL TEACHER TRAINING</span></section>
  </main>;
}
