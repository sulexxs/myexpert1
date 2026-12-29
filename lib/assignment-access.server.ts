import "server-only";
import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "./supabase/admin";
import { createClient } from "./supabase/server";

export async function getSignedInUser() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  return error ? null : user;
}

export async function getStaffRoles(user: User) {
  // Users are allowed to read their own role grants through the signed-in
  // Supabase session. Keep this check independent of the service-role key,
  // which is only needed below for privileged assignment data operations.
  const supabase = await createClient();
  const { data, error } = await supabase.from("user_role_grants").select("role").eq("user_id", user.id);
  if (error) throw error;
  return (data ?? []).map((row) => row.role as string).filter((role) => ["tutor", "admin", "super_admin"].includes(role));
}

export async function canReviewStudent(user: User, studentId: string) {
  const roles = await getStaffRoles(user);
  if (roles.includes("admin") || roles.includes("super_admin")) return true;
  if (!roles.includes("tutor")) return false;
  const admin = createAdminClient();
  const { data, error } = await admin.from("tutor_student_assignments").select("student_id").eq("student_id", studentId).eq("tutor_id", user.id).maybeSingle();
  if (error) throw error;
  return Boolean(data);
}
