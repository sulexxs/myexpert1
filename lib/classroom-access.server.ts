import "server-only";

import { createAdminClient } from "./supabase/admin";

export async function hasActiveCourseAccess(studentId: string) {
  const admin = createAdminClient();
  const { data: enrolment, error: enrolmentError } = await admin
    .from("student_enrolments")
    .select("id")
    .eq("student_id", studentId)
    .not("payment_verified_at", "is", null)
    .maybeSingle();
  if (enrolmentError) throw enrolmentError;
  if (!enrolment) return false;

  const { data: passedAttempt, error: attemptError } = await admin
    .from("readiness_attempts")
    .select("id")
    .eq("student_id", studentId)
    .eq("status", "submitted")
    .eq("passed", true)
    .limit(1)
    .maybeSingle();
  if (attemptError) throw attemptError;
  return Boolean(passedAttempt);
}
