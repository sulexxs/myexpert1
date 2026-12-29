import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../../components/page-intro";
import { AdminTutorAssignments } from "../../../components/admin-tutor-assignments";
import { getSignedInUser, getStaffRoles } from "../../../lib/assignment-access.server";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Assign tutors" };

export default async function AdminTutorAssignmentsPage() {
  const user = await getSignedInUser();
  if (!user) redirect("/login?next=%2Fadmin%2Ftutor-assignments");
  const roles = user ? await getStaffRoles(user).catch(() => []) : [];
  const allowed = roles.includes("admin") || roles.includes("super_admin");
  return <main><PageIntro label="ACADEMY ADMIN" title="Assign tutors to students.">Manage who can review each student’s practical work.</PageIntro><section className="page-content page-wrap">{allowed ? <><p className="tutor-admin-link"><Link href="/admin">← Back to admin dashboard</Link></p><AdminTutorAssignments /></> : <div className="status-panel content-narrow"><h2>Administrator access required</h2><p>Sign in with an academy administrator account to manage tutor assignments.</p></div>}</section></main>;
}
