import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

async function administrator() {
  const user = await getSignedInUser();
  if (!user) return { error: NextResponse.json({ error: "Log in to manage the curriculum." }, { status: 401 }) };
  const roles: string[] = await getStaffRoles(user).catch((): string[] => []);
  if (!roles.includes("admin") && !roles.includes("super_admin")) return { error: NextResponse.json({ error: "Administrator access is required." }, { status: 403 }) };
  return { user };
}

export async function GET() {
  const access = await administrator();
  if ("error" in access) return access.error;
  try {
    const admin = createAdminClient();
    const { data: programme, error: programmeError } = await admin.from("programmes").select("id, title, description, duration_weeks").eq("slug", "online-esl-teacher-training").maybeSingle();
    if (programmeError) throw programmeError;
    if (!programme) return NextResponse.json({ error: "The MyExpert programme record is missing." }, { status: 404 });
    const { data: modules, error: moduleError } = await admin.from("modules").select("id, position, title, summary, start_week, end_week, published_at").eq("programme_id", programme.id).order("position", { ascending: true });
    if (moduleError) throw moduleError;
    const ids = (modules ?? []).map((module) => module.id);
    const { data: lessons, error: lessonError } = ids.length ? await admin.from("lessons").select("id, module_id, position, title, learning_objectives, notes, video_asset_id, published_at").in("module_id", ids).order("position", { ascending: true }) : { data: [], error: null };
    if (lessonError) throw lessonError;
    return NextResponse.json({ programme, modules: (modules ?? []).map((module) => ({ ...module, lessons: (lessons ?? []).filter((lesson) => lesson.module_id === module.id) })) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[admin/curriculum] Could not load curriculum", error);
    return NextResponse.json({ error: "The curriculum could not be loaded. Refresh and try again." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const access = await administrator();
  if ("error" in access) return access.error;
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The curriculum update was not valid." }, { status: 400 }); }
  const action = body.action;
  const admin = createAdminClient();

  try {
    if (action === "save_module") {
      const position = Number(body.position), startWeek = Number(body.startWeek), endWeek = Number(body.endWeek);
      const title = typeof body.title === "string" ? body.title.trim() : "";
      const summary = typeof body.summary === "string" ? body.summary.trim() : "";
      if (!Number.isInteger(position) || position < 1 || position > 6 || !title || title.length > 120 || summary.length > 1200 || !Number.isInteger(startWeek) || !Number.isInteger(endWeek) || startWeek < 1 || endWeek > 8 || endWeek < startWeek) return NextResponse.json({ error: "Enter a module number from 1–6, a title, and valid programme weeks." }, { status: 400 });
      const { data: programme, error: programmeError } = await admin.from("programmes").select("id").eq("slug", "online-esl-teacher-training").single();
      if (programmeError) throw programmeError;
      const values = { programme_id: programme.id, position, title, summary, start_week: startWeek, end_week: endWeek };
      const query = typeof body.id === "string" ? admin.from("modules").update(values).eq("id", body.id) : admin.from("modules").upsert(values, { onConflict: "programme_id,position" });
      const { data, error } = await query.select("id, position, title, summary, start_week, end_week, published_at").single();
      if (error) throw error;
      return NextResponse.json({ module: data });
    }

    if (action === "save_lesson") {
      const moduleId = typeof body.moduleId === "string" ? body.moduleId : "";
      const position = Number(body.position);
      const title = typeof body.title === "string" ? body.title.trim() : "";
      const notes = typeof body.notes === "string" ? body.notes.trim() : "";
      const objectives = Array.isArray(body.objectives) ? body.objectives.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean).slice(0, 12) : [];
      const videoUrl = typeof body.videoUrl === "string" ? body.videoUrl.trim() : "";
      if (!moduleId || !Number.isInteger(position) || position < 1 || !title || title.length > 160 || notes.length > 12000 || objectives.some((item) => item.length > 220)) return NextResponse.json({ error: "Enter a lesson title and valid lesson details." }, { status: 400 });
      if (videoUrl && (!videoUrl.startsWith("https://") || videoUrl.length > 2048)) return NextResponse.json({ error: "Video links must start with https://" }, { status: 400 });
      const values = { module_id: moduleId, position, title, learning_objectives: objectives, notes, video_asset_id: videoUrl || null };
      const query = typeof body.id === "string" ? admin.from("lessons").update(values).eq("id", body.id) : admin.from("lessons").upsert(values, { onConflict: "module_id,position" });
      const { data, error } = await query.select("id, module_id, position, title, learning_objectives, notes, video_asset_id, published_at").single();
      if (error) throw error;
      return NextResponse.json({ lesson: data });
    }

    if (action === "publish_module" || action === "publish_lesson") {
      const id = typeof body.id === "string" ? body.id : "";
      const publish = body.publish === true;
      if (!id) return NextResponse.json({ error: "Choose a curriculum item first." }, { status: 400 });
      const table = action === "publish_module" ? "modules" : "lessons";
      const { error } = await admin.from(table).update({ published_at: publish ? new Date().toISOString() : null }).eq("id", id);
      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Choose a valid curriculum action." }, { status: 400 });
  } catch (error) {
    console.error("[admin/curriculum] Could not save curriculum", error);
    return NextResponse.json({ error: "That curriculum change could not be saved. Check the fields and try again." }, { status: 503 });
  }
}
