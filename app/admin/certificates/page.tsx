import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminCertificates } from "../../../components/admin-certificates";
import { PageIntro } from "../../../components/page-intro";
import { getSignedInUser, getStaffRoles } from "../../../lib/assignment-access.server";

export const metadata: Metadata = { title: "Certificate management" };

export default async function AdminCertificatesPage() {
  const user = await getSignedInUser();
  if (!user) redirect("/login?next=%2Fadmin%2Fcertificates");
  const roles = await getStaffRoles(user).catch((): string[] => []);
  const allowed = roles.includes("admin") || roles.includes("super_admin");
  return <main><PageIntro label="ACADEMY ADMIN" title="Manage completion certificates.">Issue, review, revoke and verify MyExpert Certificates of Completion.</PageIntro><section className="page-content page-wrap">{allowed ? <AdminCertificates /> : <div className="status-panel content-narrow"><h2>Administrator access required</h2><p>Sign in with an academy administrator account to manage certificates.</p></div>}</section></main>;
}
