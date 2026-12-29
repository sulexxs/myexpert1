import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminStudents } from "../../../components/admin-students";
import { PageIntro } from "../../../components/page-intro";
import { getSignedInUser, getStaffRoles } from "../../../lib/assignment-access.server";

export const metadata: Metadata = { title: "Manage students" };

export default async function AdminStudentsPage() {
  const user = await getSignedInUser();
  if (!user) redirect("/login?next=%2Fadmin%2Fstudents");
  const roles = await getStaffRoles(user).catch((): string[] => []);
  const allowed = roles.includes("admin") || roles.includes("super_admin");

  return <main>
    <PageIntro label="ACADEMY ADMIN" title="Manage student accounts.">Review learner activity, progress and practical work, and restore access when needed.</PageIntro>
    <section className="page-content page-wrap">
      {allowed ? <AdminStudents /> : <div className="status-panel content-narrow"><h2>Administrator access required</h2><p>Sign in with an academy administrator account to manage student accounts.</p></div>}
    </section>
  </main>;
}
