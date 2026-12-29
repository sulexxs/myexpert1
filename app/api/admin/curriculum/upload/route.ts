import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../../lib/supabase/admin";

export const runtime = "nodejs";
const allowedTypes = new Set(["video/mp4", "video/webm", "video/quicktime", "application/pdf", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]);

export async function POST(request: Request) {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ error: "Log in to upload course material." }, { status: 401 });
  const roles: string[] = await getStaffRoles(user).catch((): string[] => []);
  if (!roles.includes("admin") && !roles.includes("super_admin")) return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });

  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || !allowedTypes.has(file.type)) return NextResponse.json({ error: "Choose an MP4, WebM, MOV, PDF, PowerPoint, or Word file." }, { status: 400 });
    if (file.size < 1 || file.size > 250 * 1024 * 1024) return NextResponse.json({ error: "Files must be smaller than 250 MB." }, { status: 400 });
    const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
    const path = `course/${crypto.randomUUID()}.${extension}`;
    const admin = createAdminClient();
    const { error } = await admin.storage.from("academy-lessons").upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    const { data } = admin.storage.from("academy-lessons").getPublicUrl(path);
    return NextResponse.json({ url: data.publicUrl });
  } catch (error) {
    console.error("[admin/curriculum/upload] Could not upload course material", error);
    return NextResponse.json({ error: "The file could not be uploaded. Check your connection and try again." }, { status: 503 });
  }
}
