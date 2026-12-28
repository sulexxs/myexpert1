import type { Metadata } from "next";
import Link from "next/link";
import { TutorAssignmentReview } from "../../../components/tutor-assignment-review";
import { PageIntro } from "../../../components/page-intro";
import { getSignedInUser, getStaffRoles } from "../../../lib/assignment-access.server";

export const metadata: Metadata = { title: "Tutor assignment review" };
export default async function TutorAssignmentsPage() {
  const user = await getSignedInUser();
  const roles = user ? await getStaffRoles(user).catch(() => []) : [];
  const allowed = roles.some((role) => ["tutor", "admin", "super_admin"].includes(role));
  return <main><PageIntro label="TUTOR WORKSPACE" title="Review student work.">Review assigned submissions and give clear, actionable feedback.</PageIntro><section className="page-content page-wrap">{allowed ? <>{roles.some((role) => role === "admin" || role === "super_admin") && <p className="tutor-admin-link"><Link href="/admin/tutor-assignments">Manage tutor assignments →</Link></p>}<TutorAssignmentReview/></> : <div className="status-panel content-narrow"><h2>Staff access required</h2><p>This page is available to tutor and administrator accounts. Students can submit and read feedback in the <Link href="/assignments">assignment centre</Link>.</p></div>}</section></main>;
}
