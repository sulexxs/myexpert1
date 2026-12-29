"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./icon";
import { createClient } from "../lib/supabase/client";

const links = [["/programme", "The programme"], ["/curriculum", "Curriculum"], ["/classroom", "Student classroom"], ["/admissions", "Admissions"], ["/faqs", "FAQs"]];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [accountReady, setAccountReady] = useState(false);
  const [roles, setRoles] = useState<string[]>([]);
  useEffect(() => {
    const supabase = createClient();
    const syncAccount = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      setSignedIn(Boolean(user));
      if (!user) {
        setRoles([]);
        setAccountReady(true);
        return;
      }
      try {
        const response = await fetch("/api/account/role", { cache: "no-store" });
        const payload = await response.json();
        setRoles(response.ok && Array.isArray(payload.roles) ? payload.roles : []);
      } catch {
        setRoles([]);
      } finally {
        setAccountReady(true);
      }
    };
    void syncAccount();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => { void syncAccount(); });
    return () => subscription.unsubscribe();
  }, []);
  const isAdmin = roles.includes("admin") || roles.includes("super_admin");
  const isTutor = roles.includes("tutor");
  const close = () => setOpen(false);
  return <header className="site-header">
    <div className="nav-wrap">
      <Link className="brand" href="/" onClick={close} aria-label="MyExpert home"><span className="brand-mark">M</span><span className="brand-word"><strong>MYEXPERT</strong><small>INTERNATIONAL TEACHER TRAINING</small></span></Link>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open}><Icon name={open?"close":"menu"}/></button>
      <nav className={open?"nav-links is-open":"nav-links"} aria-label="Main navigation">{links.map(([href,label])=><Link href={href} key={href} onClick={close}>{label}</Link>)}<Link className="mobile-apply" href="/apply" onClick={close}>Apply for admission <Icon name="arrow" width={17}/></Link></nav>
      <div className="nav-cta">{accountReady && (signedIn ? <>{isAdmin ? <Link className="login-link" href="/admin">Admin dashboard</Link> : isTutor ? <Link className="login-link" href="/tutor/assignments">Tutor workspace</Link> : <Link className="login-link" href="/classroom">Student classroom</Link>}<Link className="login-link" href="/apply">My account</Link></> : <Link className="login-link" href="/login">Log in</Link>)}{!isAdmin && <Link className="button button-gold nav-apply" href="/apply">Apply for admission <Icon name="arrow" width={16}/></Link>}</div>
    </div>
  </header>;
}
