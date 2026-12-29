import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

async function requireAdministrator() {
  const user = await getSignedInUser();
  if (!user) return { error: NextResponse.json({ error: "Log in to manage student accounts." }, { status: 401 }) };
  const roles = await getStaffRoles(user).catch((): string[] => []);
  if (!roles.includes("admin") && !roles.includes("super_admin")) return { error: NextResponse.json({ error: "Administrator access is required." }, { status: 403 }) };
  return { user };
}

export async function GET() {
  const access = await requireAdministrator();
  if ("error" in access) return access.error;
  try {
    const admin = createAdminClient();
    const [{ data: profiles, error: profilesError }, { data: grants, error: grantsError }, { data: users, error: usersError }, { data: progress, error: progressError }, { data: submissions, error: submissionsError }, { data: enrolments, error: enrolmentsError }] = await Promise.all([
      admin.from("profiles").select("id, full_name, created_at").order("created_at", { ascending: false }).limit(1000),
      admin.from("user_role_grants").select("user_id, role"),
      admin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      admin.from("student_lesson_progress").select("student_id, lesson_key, completed_at"),
      admin.from("assignment_submissions").select("student_id, status, submitted_at"),
      admin.from("student_enrolments").select("student_id, completed_at"),
    ]);
    const failure = profilesError ?? grantsError ?? usersError ?? progressError ?? submissionsError ?? enrolmentsError;
    if (failure) {
      console.error("[admin/students] Student list could not be loaded", failure);
      return NextResponse.json({ error: "Student activity could not be loaded. Refresh and try again." }, { status: 503 });
    }
    const staffIds = new Set((grants ?? []).map((grant) => grant.user_id));
    const usersById = new Map((users?.users ?? []).map((user) => [user.id, user] as const));
    const completedByStudent = new Map<string, Set<string>>();
    for (const item of progress ?? []) {
      const keys = completedByStudent.get(item.student_id) ?? new Set<string>();
      keys.add(item.lesson_key);
      completedByStudent.set(item.student_id, keys);
    }
    const submittedByStudent = new Map<string, number>();
    const reviewedByStudent = new Map<string, number>();
    for (const submission of submissions ?? []) {
      submittedByStudent.set(submission.student_id, (submittedByStudent.get(submission.student_id) ?? 0) + 1);
      if (submission.status === "reviewed") reviewedByStudent.set(submission.student_id, (reviewedByStudent.get(submission.student_id) ?? 0) + 1);
    }
    const enrolledIds = new Set((enrolments ?? []).map((item) => item.student_id));
    const students = (profiles ?? []).filter((profile) => !staffIds.has(profile.id)).map((profile) => {
      const authUser = usersById.get(profile.id);
      const bannedUntil = authUser?.banned_until ?? null;
      return {
        id: profile.id,
        full_name: profile.full_name,
        email: authUser?.email ?? "",
        created_at: profile.created_at,
        suspended: Boolean(bannedUntil && new Date(bannedUntil).getTime() > Date.now()),
        lessons_completed: completedByStudent.get(profile.id)?.size ?? 0,
        assignments_submitted: submittedByStudent.get(profile.id) ?? 0,
        assignments_reviewed: reviewedByStudent.get(profile.id) ?? 0,
        enrolled: enrolledIds.has(profile.id),
      };
    });
    return NextResponse.json({ currentUserId: access.user.id, students }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[admin/students] Could not initialize student list", error);
    return NextResponse.json({ error: "Student account management is not available yet. Refresh and try again." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const access = await requireAdministrator();
  if ("error" in access) return access.error;
  let body: { userId?: unknown; action?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The account request was not valid." }, { status: 400 }); }
  if (typeof body.userId !== "string" || (body.action !== "suspend" && body.action !== "reactivate")) return NextResponse.json({ error: "Choose a student and a valid account action." }, { status: 400 });
  if (body.userId === access.user.id) return NextResponse.json({ error: "You cannot suspend your own administrator account." }, { status: 400 });
  try {
    const admin = createAdminClient();
    const { data: grants, error: grantsError } = await admin.from("user_role_grants").select("role").eq("user_id", body.userId);
    if (grantsError) throw grantsError;
    if ((grants ?? []).length) return NextResponse.json({ error: "Staff accounts cannot be changed from student management." }, { status: 400 });
    const { data, error } = await admin.auth.admin.updateUserById(body.userId, { ban_duration: body.action === "suspend" ? "876000h" : "none" });
    if (error) throw error;
    return NextResponse.json({ success: true, suspended: Boolean(data.user.banned_until && new Date(data.user.banned_until).getTime() > Date.now()) });
  } catch (error) {
    console.error("[admin/students] Could not update student account", error);
    return NextResponse.json({ error: "The student account could not be updated. Please try again." }, { status: 503 });
  }
}
