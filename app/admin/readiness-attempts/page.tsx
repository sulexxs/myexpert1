import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminReadinessAttempts } from "../../../components/admin-readiness-attempts";
import { PageIntro } from "../../../components/page-intro";
import { getSignedInUser, getStaffRoles } from "../../../lib/assignment-access.server";

export const metadata: Metadata = { title: "Checkpoint attempts" };

export default async function AdminReadinessAttemptsPage() {
  const user = await getSignedInUser();
  if (!user) redirect("/login?next=%2Fadmin%2Freadiness-attempts");
  const roles = await getStaffRoles(user).catch((): string[] => []);
  const allowed = roles.includes("admin") || roles.includes("super_admin");
  return <main><PageIntro label="ACADEMY ADMIN" title="Review checkpoint attempts.">See each learner’s score and inspect their answers to the 50-question English readiness checkpoint.</PageIntro><section className="page-content page-wrap">{allowed ? <AdminReadinessAttempts /> : <div className="status-panel content-narrow"><h2>Administrator access required</h2><p>Sign in with an academy administrator account to review checkpoint attempts.</p></div>}</section></main>;
}
