import { NextResponse } from "next/server";
import { createAdminClient } from "../../../../lib/supabase/admin";
import { createClient } from "../../../../lib/supabase/server";
import { READINESS_PASS_MARK } from "../../../../lib/readiness-check.server";

export const runtime = "nodejs";

type Submission = { attemptId?: unknown; answers?: unknown };

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return NextResponse.json({ error: "Log in to submit your course checkpoint." }, { status: 401 });

  let body: Submission;
  try {
    body = (await request.json()) as Submission;
  } catch {
    return NextResponse.json({ error: "The checkpoint answers were not valid." }, { status: 400 });
  }
  if (typeof body.attemptId !== "string" || !Array.isArray(body.answers)) {
    return NextResponse.json({ error: "Submit all checkpoint answers before continuing." }, { status: 400 });
  }

  const answerMap = new Map<string, number>();
  for (const item of body.answers) {
    if (!item || typeof item !== "object") return NextResponse.json({ error: "One or more answers were not valid." }, { status: 400 });
    const answer = item as { questionId?: unknown; choice?: unknown };
    if (typeof answer.questionId !== "string" || typeof answer.choice !== "number" || !Number.isInteger(answer.choice) || answer.choice < 0 || answer.choice > 3 || answerMap.has(answer.questionId)) {
      return NextResponse.json({ error: "One or more answers were not valid." }, { status: 400 });
    }
    answerMap.set(answer.questionId, Number(answer.choice));
  }
  try {
    const admin = createAdminClient();
    const { data: questions, error: questionsError } = await admin.from("readiness_question_bank").select("id, correct_choice").eq("is_active", true).order("id");
    if (questionsError || !questions || questions.length !== 50) return NextResponse.json({ error: "The checkpoint question bank is unavailable. Please try again later." }, { status: 503 });
    if (answerMap.size !== questions.length || questions.some((question) => !answerMap.has(question.id))) return NextResponse.json({ error: "Please answer all 50 questions before submitting." }, { status: 400 });
    const { data: attempt, error: attemptError } = await admin
      .from("readiness_attempts")
      .select("id, status")
      .eq("id", body.attemptId)
      .eq("student_id", user.id)
      .maybeSingle();
    if (attemptError) return NextResponse.json({ error: "We could not check this checkpoint attempt." }, { status: 503 });
    if (!attempt) return NextResponse.json({ error: "This checkpoint attempt was not found. Start a new attempt." }, { status: 404 });
    if (attempt.status !== "started") return NextResponse.json({ error: "This checkpoint attempt has already been submitted." }, { status: 409 });

    const responses = questions.map((question) => {
      const choice = answerMap.get(question.id)!;
      return { questionId: question.id, choice, isCorrect: choice === question.correct_choice };
    });
    const score = responses.filter((response) => response.isCorrect).length;
    const passed = score >= READINESS_PASS_MARK;
    const { error: submitError } = await admin.rpc("submit_readiness_attempt", {
      p_attempt_id: attempt.id,
      p_student_id: user.id,
      p_score: score,
      p_responses: responses,
    });
    if (submitError) return NextResponse.json({ error: "We could not save your checkpoint result. Please try submitting again." }, { status: 503 });

    return NextResponse.json({ score, totalQuestions: questions.length, passMark: READINESS_PASS_MARK, passed });
  } catch {
    return NextResponse.json({ error: "The checkpoint is temporarily unavailable." }, { status: 503 });
  }
}
