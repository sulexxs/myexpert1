import { NextResponse } from "next/server";
import { getAssignment } from "../../../../lib/assignment-catalog";
import { getSignedInUser } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";
const maxFileBytes = 50_000_000;
const allowedTypes = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "image/jpeg", "image/png", "video/mp4", "video/webm", "video/quicktime", "audio/mpeg", "audio/mp4", "audio/webm",
]);

export async function POST(request: Request) {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ error: "Log in before uploading assignment evidence." }, { status: 401 });
  let body: { assignmentKey?: unknown; fileName?: unknown; contentType?: unknown; size?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The upload request was not valid." }, { status: 400 }); }
  if (typeof body.assignmentKey !== "string" || !getAssignment(body.assignmentKey) || typeof body.fileName !== "string" || typeof body.contentType !== "string" || !allowedTypes.has(body.contentType) || typeof body.size !== "number" || body.size < 1 || body.size > maxFileBytes) {
    return NextResponse.json({ error: "Use a supported PDF, Word, PowerPoint, image, audio, or video file up to 50 MB." }, { status: 400 });
  }
  try {
    const safeName = body.fileName.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-140) || "submission";
    const path = `${user.id}/${body.assignmentKey}/${crypto.randomUUID()}-${safeName}`;
    const { data, error } = await createAdminClient().storage.from("student-submissions").createSignedUploadUrl(path, { upsert: false });
    if (error || !data?.token) throw error ?? new Error("No upload token was returned.");
    return NextResponse.json({ path, token: data.token });
  } catch {
    return NextResponse.json({ error: "Private uploads are not ready yet. Apply the assignment-centre migration, then try again." }, { status: 503 });
  }
}
