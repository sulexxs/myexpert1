import { NextResponse } from "next/server";
import { createAdminClient } from "../../../../lib/supabase/admin";
import { createClient } from "../../../../lib/supabase/server";

export const runtime = "nodejs";

export async function POST() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return NextResponse.json({ error: "Log in to continue to your course checkpoint." }, { status: 401 });

  try {
    const admin = createAdminClient();
    const { data: bank, error: bankError } = await admin.from("readiness_question_bank").select("id, section, prompt, choices").eq("is_active", true).order("id");
    if (bankError) return NextResponse.json({ error: "The checkpoint question bank is unavailable. Please try again later." }, { status: 503 });
    const questions = bank ?? [];
    if (questions.length !== 50) return NextResponse.json({ error: "The checkpoint is being prepared. Please contact the academy administrator." }, { status: 503 });
    const { data: attempt, error: attemptError } = await admin
      .from("readiness_attempts")
      .insert({ student_id: user.id, total_questions: questions.length, pass_mark: 30 })
      .select("id")
      .single();
    if (attemptError || !attempt) return NextResponse.json({ error: "We could not start the checkpoint. Please try again." }, { status: 503 });

    return NextResponse.json({ attemptId: attempt.id, questions, passMark: 30, totalQuestions: questions.length });
  } catch {
    return NextResponse.json({ error: "Course access is temporarily unavailable." }, { status: 503 });
  }
}
