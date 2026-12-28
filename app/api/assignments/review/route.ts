import { NextResponse } from "next/server";
import { canReviewStudent, getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

export async function GET() {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ error: "Log in to open tutor reviews." }, { status: 401 });
  try {
    const roles = await getStaffRoles(user);
    if (!roles.length) return NextResponse.json({ error: "Tutor or administrator access is required." }, { status: 403 });
    const admin = createAdminClient();
    let query = admin.from("assignment_submissions").select("id, student_id, assignment_key, response_text, external_url, files, status, score, tutor_feedback, submitted_at, reviewed_at").order("submitted_at", { ascending: false }).limit(100);
    if (!roles.includes("admin") && !roles.includes("super_admin")) {
      const { data: assignments, error: assignmentError } = await admin.from("tutor_student_assignments").select("student_id").eq("tutor_id", user.id);
      if (assignmentError) throw assignmentError;
      const studentIds = (assignments ?? []).map((item) => item.student_id);
      if (!studentIds.length) return NextResponse.json({ submissions: [] });
      query = query.in("student_id", studentIds);
    }
    const { data: submissions, error } = await query;
    if (error) throw error;
    const studentIds = [...new Set((submissions ?? []).map((item) => item.student_id))];
    const { data: profiles, error: profileError } = studentIds.length
      ? await admin.from("profiles").select("id, full_name").in("id", studentIds)
      : { data: [], error: null };
    if (profileError) throw profileError;
    const names = new Map((profiles ?? []).map((profile) => [profile.id, profile.full_name]));
    return NextResponse.json({ submissions: (submissions ?? []).map((item) => ({ ...item, student_name: names.get(item.student_id) ?? "Student" })) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Tutor submissions are not ready yet. Apply the assignment-centre migration, then try again." }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ error: "Log in to submit tutor feedback." }, { status: 401 });
  let body: { submissionId?: unknown; status?: unknown; score?: unknown; feedback?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The review was not valid JSON." }, { status: 400 }); }
  if (typeof body.submissionId !== "string" || !["reviewed", "revision_requested"].includes(String(body.status)) || typeof body.feedback !== "string" || body.feedback.trim().length < 10 || body.feedback.length > 12000 || typeof body.score !== "number" || body.score < 0 || body.score > 100) {
    return NextResponse.json({ error: "Add a score from 0 to 100, feedback of at least 10 characters, and a review decision." }, { status: 400 });
  }
  try {
    const admin = createAdminClient();
    const { data: submission, error: submissionError } = await admin.from("assignment_submissions").select("id, student_id").eq("id", body.submissionId).maybeSingle();
    if (submissionError) throw submissionError;
    if (!submission) return NextResponse.json({ error: "That submission was not found." }, { status: 404 });
    if (!(await canReviewStudent(user, submission.student_id))) return NextResponse.json({ error: "You are not assigned to review this student." }, { status: 403 });
    const { data, error } = await admin.from("assignment_submissions").update({ status: body.status, score: body.score, tutor_feedback: body.feedback.trim(), reviewed_by: user.id, reviewed_at: new Date().toISOString() }).eq("id", submission.id).select("id, status, score, tutor_feedback, reviewed_at").single();
    if (error) throw error;
    return NextResponse.json({ submission: data });
  } catch {
    return NextResponse.json({ error: "We could not save tutor feedback. Please try again." }, { status: 503 });
  }
}
