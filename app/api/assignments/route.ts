import { NextResponse } from "next/server";
import { getAssignment } from "../../../lib/assignment-catalog";
import { getSignedInUser } from "../../../lib/assignment-access.server";
import { createAdminClient } from "../../../lib/supabase/admin";

export const runtime = "nodejs";

const allowedTypes = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "image/jpeg", "image/png", "video/mp4", "video/webm", "video/quicktime", "audio/mpeg", "audio/mp4", "audio/webm",
]);
const maxFileBytes = 50_000_000;

export async function GET() {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ error: "Log in to see your saved assignment work." }, { status: 401 });
  try {
    const admin = createAdminClient();
    const { data, error } = await admin.from("assignment_submissions").select("id, student_id, assignment_key, response_text, external_url, files, status, score, tutor_feedback, submitted_at, reviewed_at").eq("student_id", user.id).order("submitted_at", { ascending: false });
    if (error) throw error;
    return NextResponse.json({ submissions: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Assignment records are not ready yet. Apply the assignment-centre migration, then try again." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ error: "Log in before submitting an assignment." }, { status: 401 });
  let body: { assignmentKey?: unknown; responseText?: unknown; externalUrl?: unknown; files?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The submission was not valid JSON." }, { status: 400 }); }
  if (typeof body.assignmentKey !== "string" || !getAssignment(body.assignmentKey)) return NextResponse.json({ error: "Choose a published assignment." }, { status: 400 });
  const assignmentKey = body.assignmentKey;
  const responseText = typeof body.responseText === "string" ? body.responseText.trim() : "";
  const externalUrl = typeof body.externalUrl === "string" ? body.externalUrl.trim() : "";
  const files = Array.isArray(body.files) ? body.files : [];
  if (responseText.length > 12000) return NextResponse.json({ error: "Keep the written response under 12,000 characters." }, { status: 400 });
  if (externalUrl) {
    try { const url = new URL(externalUrl); if (url.protocol !== "https:") throw new Error(); }
    catch { return NextResponse.json({ error: "Use a valid HTTPS link for an external file." }, { status: 400 }); }
  }
  if (files.length > 5) return NextResponse.json({ error: "Submit up to five uploaded files at a time." }, { status: 400 });
  if (!responseText && !externalUrl && files.length === 0) return NextResponse.json({ error: "Add a written response, a secure file link, or an uploaded file." }, { status: 400 });

  try {
    const admin = createAdminClient();
    const verifiedFiles: { path: string; name: string; contentType: string; size: number }[] = [];
    for (const item of files) {
      if (!item || typeof item !== "object") return NextResponse.json({ error: "A file detail is not valid." }, { status: 400 });
      const file = item as { path?: unknown; name?: unknown; contentType?: unknown; size?: unknown };
      if (typeof file.path !== "string" || !file.path.startsWith(`${user.id}/${assignmentKey}/`) || typeof file.name !== "string" || typeof file.contentType !== "string" || !allowedTypes.has(file.contentType) || typeof file.size !== "number" || file.size < 1 || file.size > maxFileBytes) return NextResponse.json({ error: "A submitted file is not allowed or exceeds the 50 MB limit." }, { status: 400 });
      const folder = `${user.id}/${assignmentKey}`;
      const leaf = file.path.slice(folder.length + 1);
      if (!leaf || leaf.includes("/") || leaf.includes("..")) return NextResponse.json({ error: "A submitted file path is not valid." }, { status: 400 });
      const { data: stored, error: storageError } = await admin.storage.from("student-submissions").list(folder, { limit: 100, search: leaf });
      if (storageError || !stored?.some((entry) => entry.name === leaf)) return NextResponse.json({ error: "An uploaded file could not be verified. Please upload it again." }, { status: 400 });
      verifiedFiles.push({ path: file.path, name: file.name.slice(0, 240), contentType: file.contentType, size: file.size });
    }

    const { data, error } = await admin.from("assignment_submissions").insert({ student_id: user.id, assignment_key: assignmentKey, response_text: responseText, external_url: externalUrl || null, files: verifiedFiles, status: "submitted" }).select("id, assignment_key, status, submitted_at").single();
    if (error || !data) throw error ?? new Error("No submission was saved.");
    return NextResponse.json({ submission: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not save this submission. Check that the assignment-centre migration has been applied, then try again." }, { status: 503 });
  }
}
