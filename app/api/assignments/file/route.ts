import { NextResponse } from "next/server";
import { canReviewStudent, getSignedInUser } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ error: "Log in to open assignment files." }, { status: 401 });
  const url = new URL(request.url);
  const submissionId = url.searchParams.get("submissionId");
  const path = url.searchParams.get("path");
  if (!submissionId || !path) return NextResponse.json({ error: "Choose a submitted file." }, { status: 400 });
  try {
    const admin = createAdminClient();
    const { data: submission, error } = await admin.from("assignment_submissions").select("id, student_id, files").eq("id", submissionId).maybeSingle();
    if (error) throw error;
    if (!submission) return NextResponse.json({ error: "That submission was not found." }, { status: 404 });
    if (submission.student_id !== user.id && !(await canReviewStudent(user, submission.student_id))) return NextResponse.json({ error: "You cannot open this student’s submission." }, { status: 403 });
    const files = Array.isArray(submission.files) ? submission.files as { path?: unknown }[] : [];
    if (!files.some((file) => file.path === path)) return NextResponse.json({ error: "That file is not attached to this submission." }, { status: 404 });
    const { data: signed, error: signedError } = await admin.storage.from("student-submissions").createSignedUrl(path, 60);
    if (signedError || !signed?.signedUrl) throw signedError ?? new Error("Could not prepare a secure file link.");
    return NextResponse.redirect(signed.signedUrl, { status: 302 });
  } catch {
    return NextResponse.json({ error: "This file could not be opened right now." }, { status: 503 });
  }
}
