import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getSignedInUser, getStaffRoles } from "../../../../lib/assignment-access.server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

const REQUIRED_CHECKS = ["enrolment", "readiness", "modules", "assignments", "assessments", "demonstrations"] as const;

async function requireAdministrator() {
  const user = await getSignedInUser();
  if (!user) return { error: NextResponse.json({ error: "Log in to manage certificates." }, { status: 401 }) };
  const roles = await getStaffRoles(user).catch((): string[] => []);
  if (!roles.includes("admin") && !roles.includes("super_admin")) return { error: NextResponse.json({ error: "Administrator access is required." }, { status: 403 }) };
  return { user };
}

export async function GET() {
  const access = await requireAdministrator();
  if ("error" in access) return access.error;
  try {
    const admin = createAdminClient();
    const [{ data: profiles, error: profileError }, { data: roles, error: roleError }, { data: certificates, error: certificateError }] = await Promise.all([
      admin.from("profiles").select("id, full_name").order("full_name", { ascending: true }).limit(1000),
      admin.from("user_role_grants").select("user_id, role"),
      admin.from("completion_certificates").select("id, certificate_number, student_id, student_name, programme_title, eligibility_checks, issued_at, revoked_at, revoke_reason").order("issued_at", { ascending: false }).limit(1000),
    ]);
    const failure = profileError ?? roleError ?? certificateError;
    if (failure) throw failure;
    const staff = new Set((roles ?? []).filter((item) => ["tutor", "admin", "super_admin"].includes(item.role)).map((item) => item.user_id));
    return NextResponse.json({ students: (profiles ?? []).filter((profile) => !staff.has(profile.id)), certificates: certificates ?? [] }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[admin/certificates] Could not load certificate records", error);
    return NextResponse.json({ error: "Certificate records are not available yet. Apply migration 0011, then refresh." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const access = await requireAdministrator();
  if ("error" in access) return access.error;
  let body: { action?: unknown; studentId?: unknown; checks?: unknown; certificateId?: unknown; reason?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The certificate request was not valid." }, { status: 400 }); }
  try {
    const admin = createAdminClient();
    if (body.action === "issue") {
      if (typeof body.studentId !== "string" || !body.checks || typeof body.checks !== "object") return NextResponse.json({ error: "Choose a student and confirm every completion requirement." }, { status: 400 });
      const checks = body.checks as Record<string, unknown>;
      if (!REQUIRED_CHECKS.every((key) => checks[key] === true)) return NextResponse.json({ error: "Confirm all six completion requirements before issuing a certificate." }, { status: 400 });
      const { data: student, error: studentError } = await admin.from("profiles").select("id, full_name").eq("id", body.studentId).maybeSingle();
      if (studentError) throw studentError;
      if (!student) return NextResponse.json({ error: "That student profile was not found." }, { status: 404 });
      const { data: existing, error: existingError } = await admin.from("completion_certificates").select("id").eq("student_id", student.id).is("revoked_at", null).maybeSingle();
      if (existingError) throw existingError;
      if (existing) return NextResponse.json({ error: "This student already has an active certificate." }, { status: 409 });
      const certificateNumber = `MXC-${randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
      const { data: certificate, error } = await admin.from("completion_certificates").insert({ certificate_number: certificateNumber, student_id: student.id, student_name: student.full_name, eligibility_checks: Object.fromEntries(REQUIRED_CHECKS.map((key) => [key, true])), issued_by: access.user.id }).select("id, certificate_number, student_id, student_name, programme_title, eligibility_checks, issued_at, revoked_at, revoke_reason").single();
      if (error) throw error;
      await admin.from("audit_logs").insert({ actor_id: access.user.id, action: "certificate.issued", entity_type: "completion_certificate", entity_id: certificate.id, details: { certificate_number: certificate.certificate_number, student_id: student.id } });
      return NextResponse.json({ certificate }, { status: 201 });
    }
    if (body.action === "revoke") {
      if (typeof body.certificateId !== "string" || typeof body.reason !== "string" || !body.reason.trim() || body.reason.trim().length > 500) return NextResponse.json({ error: "Choose a certificate and enter a reason of up to 500 characters." }, { status: 400 });
      const { data: certificate, error } = await admin.from("completion_certificates").update({ revoked_at: new Date().toISOString(), revoked_by: access.user.id, revoke_reason: body.reason.trim() }).eq("id", body.certificateId).is("revoked_at", null).select("id, certificate_number").maybeSingle();
      if (error) throw error;
      if (!certificate) return NextResponse.json({ error: "The active certificate was not found." }, { status: 404 });
      await admin.from("audit_logs").insert({ actor_id: access.user.id, action: "certificate.revoked", entity_type: "completion_certificate", entity_id: certificate.id, details: { certificate_number: certificate.certificate_number, reason: body.reason.trim() } });
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: "Choose a valid certificate action." }, { status: 400 });
  } catch (error) {
    console.error("[admin/certificates] Could not update certificate records", error);
    return NextResponse.json({ error: "The certificate request could not be completed. Apply migration 0011 if this is the first setup, then try again." }, { status: 503 });
  }
}
