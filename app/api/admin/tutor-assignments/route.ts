import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

type SupabaseFailure = { code?: string; message?: string; hint?: string };

function reportDatabaseFailure(operation: string, error: SupabaseFailure) {
  // Keep database details in the server logs so the issue can be diagnosed
  // without exposing schema information to students or other browser users.
  console.error("[admin/tutor-assignments] Supabase request failed", {
    operation,
    code: error.code ?? "unknown",
    message: error.message ?? "No error message returned",
    hint: error.hint,
  });
}

async function getAdministrator() {
  const user = await getSignedInUser();
  if (!user) return { error: NextResponse.json({ error: "Log in to manage tutor assignments." }, { status: 401 }) };
  const roles: string[] = await getStaffRoles(user).catch((): string[] => []);
  if (!roles.includes("admin") && !roles.includes("super_admin")) {
    return { error: NextResponse.json({ error: "Administrator access is required." }, { status: 403 }) };
  }
  return { user };
}

export async function GET() {
  const access = await getAdministrator();
  if ("error" in access) return access.error;
  try {
    const admin = createAdminClient();
    const [{ data: profiles, error: profileError }, { data: tutorRoles, error: rolesError }, { data: assignments, error: assignmentsError }] = await Promise.all([
      admin.from("profiles").select("id, full_name").order("full_name", { ascending: true }).limit(1000),
      admin.from("user_role_grants").select("user_id, role"),
      admin.from("tutor_student_assignments").select("student_id, tutor_id, assigned_at").order("assigned_at", { ascending: false }),
    ]);
    if (profileError) {
      reportDatabaseFailure("load profiles", profileError);
      return NextResponse.json({ error: "Student and tutor accounts could not be loaded." }, { status: 503 });
    }
    if (rolesError) {
      reportDatabaseFailure("load staff roles", rolesError);
      return NextResponse.json({ error: "Staff accounts could not be loaded." }, { status: 503 });
    }
    if (assignmentsError) {
      reportDatabaseFailure("load tutor assignments", assignmentsError);
      return NextResponse.json({ error: "Tutor assignments could not be loaded." }, { status: 503 });
    }
    const names = new Map((profiles ?? []).map((profile) => [profile.id, profile.full_name]));
    const tutors = new Set((tutorRoles ?? []).filter((role) => role.role === "tutor").map((role) => role.user_id));
    const staff = new Set((tutorRoles ?? []).filter((role) => ["tutor", "admin", "super_admin"].includes(role.role)).map((role) => role.user_id));
    return NextResponse.json({
      students: (profiles ?? []).filter((profile) => !staff.has(profile.id)),
      tutors: (profiles ?? []).filter((profile) => tutors.has(profile.id)),
      assignments: (assignments ?? []).map((item) => ({ ...item, student_name: names.get(item.student_id) ?? "Student", tutor_name: names.get(item.tutor_id) ?? "Tutor" })),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[admin/tutor-assignments] Could not initialize assignment list", error);
    return NextResponse.json({ error: "Tutor assignments are not available yet. Please refresh and try again." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const access = await getAdministrator();
  if ("error" in access) return access.error;
  let body: { studentId?: unknown; tutorId?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The assignment request was not valid." }, { status: 400 }); }
  if (typeof body.studentId !== "string" || typeof body.tutorId !== "string" || body.studentId === body.tutorId) {
    return NextResponse.json({ error: "Choose a student and a different tutor." }, { status: 400 });
  }
  try {
    const admin = createAdminClient();
    const [{ data: student, error: studentError }, { data: tutorRole, error: tutorError }] = await Promise.all([
      admin.from("profiles").select("id").eq("id", body.studentId).maybeSingle(),
      admin.from("user_role_grants").select("user_id").eq("user_id", body.tutorId).eq("role", "tutor").maybeSingle(),
    ]);
    if (studentError) throw studentError;
    if (tutorError) throw tutorError;
    if (!student) return NextResponse.json({ error: "That student account was not found." }, { status: 404 });
    if (!tutorRole) return NextResponse.json({ error: "Choose an account that has the tutor role." }, { status: 400 });
    const { error } = await admin.from("tutor_student_assignments").upsert({ student_id: body.studentId, tutor_id: body.tutorId, assigned_by: access.user.id }, { onConflict: "student_id,tutor_id" });
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("[admin/tutor-assignments] Could not save tutor assignment", error);
    return NextResponse.json({ error: "We could not save this tutor assignment. Please try again." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  const access = await getAdministrator();
  if ("error" in access) return access.error;
  let body: { studentId?: unknown; tutorId?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The removal request was not valid." }, { status: 400 }); }
  if (typeof body.studentId !== "string" || typeof body.tutorId !== "string") return NextResponse.json({ error: "Choose an existing assignment to remove." }, { status: 400 });
  try {
    const { error } = await createAdminClient().from("tutor_student_assignments").delete().eq("student_id", body.studentId).eq("tutor_id", body.tutorId);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[admin/tutor-assignments] Could not remove tutor assignment", error);
    return NextResponse.json({ error: "We could not remove this tutor assignment. Please try again." }, { status: 503 });
  }
}
