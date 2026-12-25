import type { Metadata } from "next";
import { PageIntro } from "../../components/page-intro";

export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return <main><PageIntro label="CONTACT MYEXPERT" title="We’re preparing the admissions support desk.">Contact details and applicant support channels will be published when the admissions portal is ready.</PageIntro>
    <section className="page-content page-wrap content-narrow"><div className="status-panel"><h2>Applicant support is in development</h2><p>No contact email or support portal has been confirmed yet. We’ll add verified contact details here before applications open.</p></div></section>
  </main>;
}
