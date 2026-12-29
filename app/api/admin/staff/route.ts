import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

async function requireAdministrator() {
  const user = await getSignedInUser();
  if (!user) return { error: NextResponse.json({ error: "Log in to manage staff access." }, { status: 401 }) };
  const roles: string[] = await getStaffRoles(user).catch((): string[] => []);
  if (!roles.includes("admin") && !roles.includes("super_admin")) return { error: NextResponse.json({ error: "Administrator access is required." }, { status: 403 }) };
  return { user };
}

export async function GET() {
  const access = await requireAdministrator();
  if ("error" in access) return access.error;

  try {
    const admin = createAdminClient();
    const [{ data: profiles, error: profileError }, { data: grants, error: grantError }, { data: users, error: usersError }] = await Promise.all([
      admin.from("profiles").select("id, full_name").order("full_name", { ascending: true }).limit(1000),
      admin.from("user_role_grants").select("user_id, role"),
      admin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
    ]);
    if (profileError || grantError || usersError) {
      console.error("[admin/staff] Account list could not be loaded", profileError ?? grantError ?? usersError);
      return NextResponse.json({ error: "Account details could not be loaded. Please refresh and try again." }, { status: 503 });
    }
    const emailById = new Map<string, string>((users?.users ?? []).map((user) => [user.id, user.email ?? ""] as const));
    const tutorIds = new Set((grants ?? []).filter((grant) => grant.role === "tutor").map((grant) => grant.user_id));
    return NextResponse.json({ currentUserId: access.user.id, accounts: (profiles ?? []).map((profile) => ({ ...profile, email: emailById.get(profile.id) ?? "", tutor: tutorIds.has(profile.id) })) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[admin/staff] Could not initialize account list", error);
    return NextResponse.json({ error: "Staff access is not available yet. Please refresh and try again." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const access = await requireAdministrator();
  if ("error" in access) return access.error;
  let body: { userId?: unknown; action?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The access request was not valid." }, { status: 400 }); }
  if (typeof body.userId !== "string" || (body.action !== "grant_tutor" && body.action !== "revoke_tutor")) return NextResponse.json({ error: "Choose an account and a valid tutor access action." }, { status: 400 });
  if (body.userId === access.user.id) return NextResponse.json({ error: "Use a separate account for tutor work so administrator access stays clear." }, { status: 400 });

  try {
    const admin = createAdminClient();
    if (body.action === "grant_tutor") {
      const { error } = await admin.from("user_role_grants").upsert({ user_id: body.userId, role: "tutor", granted_by: access.user.id }, { onConflict: "user_id,role" });
      if (error) throw error;
    } else {
      const { error } = await admin.from("user_role_grants").delete().eq("user_id", body.userId).eq("role", "tutor");
      if (error) throw error;
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[admin/staff] Could not change tutor role", error);
    return NextResponse.json({ error: "We could not change tutor access. Please try again." }, { status: 503 });
  }
}
