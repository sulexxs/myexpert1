import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageIntro } from "../../../components/page-intro";
import { AdminCurriculum } from "../../../components/admin-curriculum";
import { getSignedInUser, getStaffRoles } from "../../../lib/assignment-access.server";

export const metadata: Metadata = { title: "Manage courses" };

export default async function AdminCurriculumPage() {
  const user = await getSignedInUser();
  if (!user) redirect("/login?next=%2Fadmin%2Fcurriculum");
  const roles: string[] = await getStaffRoles(user).catch((): string[] => []);
  const allowed = roles.includes("admin") || roles.includes("super_admin");
  return <main>
    <PageIntro label="ACADEMY ADMIN" title="Manage the course curriculum.">Edit the six programme modules, their lessons, teaching notes, and uploaded resources.</PageIntro>
    <section className="page-content page-wrap">
      {allowed ? <AdminCurriculum /> : <div className="status-panel content-narrow"><h2>Administrator access required</h2><p>Sign in with an academy administrator account to manage course content.</p></div>}
    </section>
  </main>;
}
