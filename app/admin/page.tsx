import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "../../components/page-intro";
import { getSignedInUser, getStaffRoles } from "../../lib/assignment-access.server";

export const metadata: Metadata = { title: "Admin dashboard" };

export default async function AdminDashboardPage() {
  const user = await getSignedInUser();
  if (!user) redirect("/login?next=%2Fadmin");

  let roles: string[] = [];
  try {
    roles = await getStaffRoles(user);
  } catch {
    return <main><PageIntro label="ACADEMY ADMIN" title="Your admin workspace.">Manage the learning programme and support the people taking it.</PageIntro><section className="page-content page-wrap"><div className="status-panel content-narrow"><h2>We couldn’t load your account permissions.</h2><p>Refresh this page. If you still see this message, the account role lookup needs attention.</p></div></section></main>;
  }

  const isAdmin = roles.includes("admin") || roles.includes("super_admin");
  if (!isAdmin) return <main><PageIntro label="ACADEMY ADMIN" title="Your admin workspace.">Manage the learning programme and support the people taking it.</PageIntro><section className="page-content page-wrap"><div className="status-panel content-narrow"><h2>Administrator access required</h2><p>This account is signed in, but it does not have an academy administrator role. Sign in with the administrator account or ask an existing administrator to grant access.</p><Link className="button button-gold" href="/apply">Open my account</Link></div></section></main>;

  return <main>
    <PageIntro label="ACADEMY ADMIN" title="Your admin workspace.">Manage the learning programme and support the people taking it.</PageIntro>
    <section className="page-content page-wrap">
      <div className="admin-dashboard-heading"><div><span className="section-label">MYEXPERT ADMINISTRATION</span><h2>Choose a workspace.</h2><p>Your administrator sign-in is active. Open a tool below to manage tutor reviews or preview the learner experience.</p></div><span className="admin-role-badge">Administrator</span></div>
      <div className="admin-dashboard-grid">
        <Link className="admin-dashboard-card" href="/admin/tutor-assignments"><span className="section-label">TUTOR MANAGEMENT</span><h3>Assign tutors</h3><p>Connect tutors to learners and manage existing assignments.</p><span className="admin-dashboard-action">Open tutor assignments <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/admin/staff"><span className="section-label">ACCOUNT ACCESS</span><h3>Manage tutor access</h3><p>Give an existing academy account tutor access or remove that role.</p><span className="admin-dashboard-action">Open staff access <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/admin/students"><span className="section-label">STUDENT MANAGEMENT</span><h3>Manage student accounts</h3><p>Review lesson and assignment activity, then suspend or restore a student’s sign-in.</p><span className="admin-dashboard-action">Open student management <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/admin/curriculum"><span className="section-label">COURSE CONTENT</span><h3>Manage modules and lessons</h3><p>Edit module summaries, lesson explanations, objectives, and upload videos or documents.</p><span className="admin-dashboard-action">Open curriculum manager <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/admin/question-bank"><span className="section-label">ENGLISH CHECKPOINT</span><h3>Manage checkpoint questions</h3><p>Edit the 50 questions, choices, correct answers, and whether a question is currently included.</p><span className="admin-dashboard-action">Open question bank <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/admin/readiness-attempts"><span className="section-label">ENGLISH CHECKPOINT</span><h3>Review learner attempts</h3><p>See each submitted score and review learner answers alongside the correct responses.</p><span className="admin-dashboard-action">Open attempt records <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/admin/certificates"><span className="section-label">CERTIFICATION</span><h3>Manage completion certificates</h3><p>Confirm programme completion, issue unique certificates, revoke records, and open public verification pages.</p><span className="admin-dashboard-action">Open certificate management <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/tutor/assignments"><span className="section-label">ASSESSMENT CENTRE</span><h3>Review submitted work</h3><p>Open the tutor workspace to review submissions and give feedback.</p><span className="admin-dashboard-action">Open review workspace <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/classroom"><span className="section-label">LEARNER EXPERIENCE</span><h3>Preview the classroom</h3><p>See the current course modules and interactive learning materials as a learner.</p><span className="admin-dashboard-action">Open classroom preview <span aria-hidden="true">→</span></span></Link>
        <Link className="admin-dashboard-card" href="/readiness-check"><span className="section-label">ENGLISH CHECKPOINT</span><h3>Preview the readiness check</h3><p>Review the English checkpoint that learners take before moving into the course modules.</p><span className="admin-dashboard-action">Open checkpoint <span aria-hidden="true">→</span></span></Link>
      </div>
      <p className="admin-dashboard-note">Downloadable student reports are available in student management. Certificate issuance requires the administrator to confirm all six completion requirements for each student.</p>
    </section>
  </main>;
}
