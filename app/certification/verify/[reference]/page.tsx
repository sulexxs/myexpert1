import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "../../../../components/page-intro";
import { createAdminClient } from "../../../../lib/supabase/admin";

export const metadata: Metadata = { title: "Verify a completion certificate" };

export default async function VerifyCertificatePage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  if (!/^MXC-[A-F0-9]{12}$/.test(reference)) notFound();
  let certificate;
  try {
    const { data, error } = await createAdminClient().from("completion_certificates").select("certificate_number, student_name, programme_title, issued_at, revoked_at").eq("certificate_number", reference).maybeSingle();
    if (error) throw error;
    certificate = data;
  } catch (error) {
    console.error("[certification/verify] Certificate lookup failed", error);
    return <main><PageIntro label="CERTIFICATE VERIFICATION" title="Verification is temporarily unavailable.">Please try again shortly.</PageIntro></main>;
  }
  if (!certificate) notFound();
  return <main><PageIntro label="CERTIFICATE VERIFICATION" title={certificate.revoked_at ? "This certificate has been revoked." : "Certificate verified."}>{certificate.revoked_at ? "This certificate is not currently valid." : "The certificate reference matches an active MyExpert record."}</PageIntro><section className="page-content page-wrap content-narrow"><div className="status-panel"><span className="section-label">{certificate.revoked_at ? "REVOKED" : "VALID MYEXPERT CERTIFICATE"}</span><h2>{certificate.student_name}</h2><p>{certificate.programme_title}</p><p>Reference: <strong>{certificate.certificate_number}</strong></p><p>Issued: {new Date(certificate.issued_at).toLocaleDateString()}</p><div className="notice">This is an academy-issued Certificate of Completion. It is not an externally accredited TEFL/TESOL qualification.</div><Link className="button button-quiet" href="/certification">About MyExpert certification</Link></div></section></main>;
}
