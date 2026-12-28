import { NextResponse } from "next/server";
import { createAdminClient } from "../../../../lib/supabase/admin";
import { createClient } from "../../../../lib/supabase/server";
import { READINESS_QUESTIONS } from "../../../../lib/readiness-check.server";

export const runtime = "nodejs";

export async function POST() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return NextResponse.json({ error: "Log in to continue to your course checkpoint." }, { status: 401 });

  try {
    const admin = createAdminClient();
    const { data: enrolment, error: enrolmentError } = await admin
      .from("student_enrolments")
      .select("id, payment_verified_at")
      .eq("student_id", user.id)
      .not("payment_verified_at", "is", null)
      .maybeSingle();
    if (enrolmentError) return NextResponse.json({ error: "We could not confirm your course access. Please try again later." }, { status: 503 });
    if (!enrolment) return NextResponse.json({ error: "This checkpoint opens after your course enrolment is confirmed." }, { status: 403 });

    const { data: attempt, error: attemptError } = await admin
      .from("readiness_attempts")
      .insert({ student_id: user.id, total_questions: READINESS_QUESTIONS.length, pass_mark: 30 })
      .select("id")
      .single();
    if (attemptError || !attempt) return NextResponse.json({ error: "We could not start the checkpoint. Please try again." }, { status: 503 });

    const questions = READINESS_QUESTIONS.map(({ id, section, prompt, choices }) => ({ id, section, prompt, choices }));
    return NextResponse.json({ attemptId: attempt.id, questions, passMark: 30, totalQuestions: questions.length });
  } catch {
    return NextResponse.json({ error: "Course access is temporarily unavailable." }, { status: 503 });
  }
}
