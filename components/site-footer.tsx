import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-top page-wrap">
      <div className="footer-brand"><Link className="brand" href="/"><span className="brand-mark">M</span><span className="brand-word"><strong>MYEXPERT</strong><small>INTERNATIONAL TEACHER TRAINING</small></span></Link><p>Learn. Teach. Inspire. Go Global.</p></div>
      <div className="footer-nav"><div><strong>Explore</strong><Link href="/programme">The programme</Link><Link href="/curriculum">Curriculum</Link><Link href="/careers">Career pathways</Link></div><div><strong>Admissions</strong><Link href="/admissions">How to apply</Link><Link href="/certification">Certification</Link><Link href="/faqs">FAQs</Link></div><div><strong>MyExpert</strong><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/login">Student login</Link></div></div>
    </div>
    <div className="footer-bottom page-wrap"><span>© {new Date().getFullYear()} MyExpert International Teacher Training</span><span>MyExpert Certificate of Completion · English-language programme</span></div>
  </footer>;
}
