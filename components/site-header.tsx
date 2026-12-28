"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "./icon";

const links = [["/programme", "The programme"], ["/curriculum", "Curriculum"], ["/classroom", "Student classroom"], ["/admissions", "Admissions"], ["/faqs", "FAQs"]];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <div className="nav-wrap">
      <Link className="brand" href="/" onClick={close} aria-label="MyExpert home"><span className="brand-mark">M</span><span className="brand-word"><strong>MYEXPERT</strong><small>INTERNATIONAL TEACHER TRAINING</small></span></Link>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open}><Icon name={open?"close":"menu"}/></button>
      <nav className={open?"nav-links is-open":"nav-links"} aria-label="Main navigation">{links.map(([href,label])=><Link href={href} key={href} onClick={close}>{label}</Link>)}<Link className="mobile-apply" href="/apply" onClick={close}>Apply for admission <Icon name="arrow" width={17}/></Link></nav>
      <div className="nav-cta"><Link className="login-link" href="/login">Log in</Link><Link className="button button-gold nav-apply" href="/apply">Apply for admission <Icon name="arrow" width={16}/></Link></div>
    </div>
  </header>;
}
