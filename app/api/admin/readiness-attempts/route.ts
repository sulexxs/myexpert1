import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

export async function GET() {
  const user = await getSignedInUser();
  if (!user) return NextResponse.json({ error: "Log in to review checkpoint attempts." }, { status: 401 });
  const roles = await getStaffRoles(user).catch((): string[] => []);
  if (!roles.includes("admin") && !roles.includes("super_admin")) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  try {
    const admin = createAdminClient();
    const [{ data: attempts, error: attemptsError }, { data: bank, error: bankError }, { data: profiles, error: profilesError }, { data: authUsers, error: usersError }] = await Promise.all([
      admin.from("readiness_attempts").select("id, student_id, status, score, pass_mark, total_questions, passed, started_at, submitted_at").eq("status", "submitted").order("submitted_at", { ascending: false }).limit(100),
      admin.from("readiness_question_bank").select("id, section, prompt, choices, correct_choice").order("id"),
      admin.from("profiles").select("id, full_name"),
      admin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
    ]);
    const failure = attemptsError ?? bankError ?? profilesError ?? usersError;
    if (failure) throw failure;

    const attemptRows = attempts ?? [];
    const attemptIds = attemptRows.map((attempt) => attempt.id);
    const { data: responses, error: responsesError } = attemptIds.length
      ? await admin.from("readiness_responses").select("attempt_id, question_id, selected_choice, is_correct").in("attempt_id", attemptIds)
      : { data: [], error: null };
    if (responsesError) throw responsesError;

    const profileById = new Map((profiles ?? []).map((profile) => [profile.id, profile.full_name ?? "Student"]));
    const emailById = new Map((authUsers?.users ?? []).map((entry) => [entry.id, entry.email ?? ""]));
    const questionById = new Map((bank ?? []).map((question) => [question.id, question]));
    const responseByAttempt = new Map<string, typeof responses>();
    for (const response of responses ?? []) {
      const current = responseByAttempt.get(response.attempt_id) ?? [];
      current.push(response);
      responseByAttempt.set(response.attempt_id, current);
    }

    return NextResponse.json({ attempts: attemptRows.map((attempt) => ({
      ...attempt,
      student_name: profileById.get(attempt.student_id) ?? "Student",
      email: emailById.get(attempt.student_id) ?? "",
      responses: (responseByAttempt.get(attempt.id) ?? []).map((response) => {
        const question = questionById.get(response.question_id);
        return {
          question_id: response.question_id,
          section: question?.section ?? "Checkpoint",
          prompt: question?.prompt ?? "Question content is unavailable.",
          choices: question?.choices ?? [],
          selected_choice: response.selected_choice,
          correct_choice: question?.correct_choice ?? null,
          is_correct: response.is_correct,
        };
      }).sort((a, b) => a.question_id.localeCompare(b.question_id)),
    })) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[admin/readiness-attempts] Could not load checkpoint attempts", error);
    return NextResponse.json({ error: "Checkpoint attempts could not be loaded. Apply the readiness and question bank updates, then refresh." }, { status: 503 });
  }
}
