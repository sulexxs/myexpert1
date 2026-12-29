import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";
import { READINESS_QUESTIONS } from "../../../../lib/readiness-check.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

async function administrator() {
  const user = await getSignedInUser();
  if (!user) return { error: NextResponse.json({ error: "Log in to manage the question bank." }, { status: 401 }) };
  const roles = await getStaffRoles(user).catch((): string[] => []);
  if (!roles.includes("admin") && !roles.includes("super_admin")) return { error: NextResponse.json({ error: "Administrator access is required." }, { status: 403 }) };
  return { user };
}

export async function GET() {
  const access = await administrator();
  if ("error" in access) return access.error;
  try {
    const admin = createAdminClient();
    const seed = READINESS_QUESTIONS.map((item) => ({ id: item.id, section: item.section, prompt: item.prompt, choices: item.choices, correct_choice: item.answer }));
    const { error: seedError } = await admin.from("readiness_question_bank").upsert(seed, { onConflict: "id", ignoreDuplicates: true });
    if (seedError) throw seedError;
    const { data, error } = await admin.from("readiness_question_bank").select("id, section, prompt, choices, correct_choice, is_active, updated_at").order("id");
    if (error) throw error;
    return NextResponse.json({ questions: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[admin/question-bank] Could not load question bank", error);
    return NextResponse.json({ error: "The question bank could not be loaded. Apply migration 0010, then refresh." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const access = await administrator();
  if ("error" in access) return access.error;
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The question details were not valid." }, { status: 400 }); }
  const id = typeof body.id === "string" ? body.id : "";
  const section = typeof body.section === "string" ? body.section.trim() : "";
  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  const choices = Array.isArray(body.choices) ? body.choices.map((value) => typeof value === "string" ? value.trim() : "") : [];
  const correctChoice = Number(body.correctChoice);
  const active = body.active !== false;
  if (!/^R(?:[0-4][0-9]|50)$/.test(id) || !section || section.length > 80 || !prompt || prompt.length > 1200 || choices.length !== 4 || choices.some((choice) => !choice || choice.length > 300) || !Number.isInteger(correctChoice) || correctChoice < 0 || correctChoice > 3) {
    return NextResponse.json({ error: "Enter a section, question, four answer choices, and the correct answer." }, { status: 400 });
  }
  try {
    const { data, error } = await createAdminClient().from("readiness_question_bank").upsert({ id, section, prompt, choices, correct_choice: correctChoice, is_active: active, updated_at: new Date().toISOString() }).select("id, section, prompt, choices, correct_choice, is_active, updated_at").single();
    if (error) throw error;
    return NextResponse.json({ question: data });
  } catch (error) {
    console.error("[admin/question-bank] Could not save question", error);
    return NextResponse.json({ error: "That question could not be saved. Refresh and try again." }, { status: 503 });
  }
}
