import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminQuestionBank } from "../../../components/admin-question-bank";
import { PageIntro } from "../../../components/page-intro";
import { getSignedInUser, getStaffRoles } from "../../../lib/assignment-access.server";

export const metadata: Metadata = { title: "English checkpoint question bank" };

export default async function AdminQuestionBankPage() {
  const user = await getSignedInUser();
  if (!user) redirect("/login?next=%2Fadmin%2Fquestion-bank");
  const roles = await getStaffRoles(user).catch((): string[] => []);
  const allowed = roles.includes("admin") || roles.includes("super_admin");
  return <main><PageIntro label="ACADEMY ADMIN" title="Manage the English checkpoint.">Review the 50 course checkpoint questions, edit answer choices, and select the correct answer.</PageIntro><section className="page-content page-wrap">{allowed ? <AdminQuestionBank /> : <div className="status-panel content-narrow"><h2>Administrator access required</h2><p>Sign in with an academy administrator account to manage checkpoint questions.</p></div>}</section></main>;
}
