import type { Metadata } from "next";
import Link from "next/link";
import { AssignmentCentre } from "../../components/assignment-centre";
import { PageIntro } from "../../components/page-intro";
import { createClient } from "../../lib/supabase/server";

export const metadata: Metadata = { title: "Assignments" };
export default async function AssignmentsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <main><PageIntro label="LEARNING ASSESSMENTS" title="Put your learning into practice.">Submit your course work, check the status of each submission, and read tutor feedback when it is ready.</PageIntro><section className="page-content page-wrap"><AssignmentCentre previewMode={!user}/><p className="prep-back-link"><Link className="underlined-link" href="/classroom">Back to my classroom <span aria-hidden="true">→</span></Link></p></section></main>;
}
