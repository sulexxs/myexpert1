import { NextResponse } from "next/server";
import { createAdminClient } from "../../../../../lib/supabase/admin";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  if (!/^MXC-[A-F0-9]{12}$/.test(reference)) return NextResponse.json({ error: "Certificate not found." }, { status: 404 });
  try {
    const { data, error } = await createAdminClient().from("completion_certificates").select("certificate_number, student_name, programme_title, issued_at, revoked_at").eq("certificate_number", reference).maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ error: "Certificate not found." }, { status: 404 });
    return NextResponse.json({ valid: !data.revoked_at, certificate: { reference: data.certificate_number, studentName: data.student_name, programmeTitle: data.programme_title, issuedAt: data.issued_at, status: data.revoked_at ? "revoked" : "valid" } }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[certificates/verify] Could not check certificate", error);
    return NextResponse.json({ error: "Certificate verification is temporarily unavailable." }, { status: 503 });
  }
}
