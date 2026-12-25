import type { ReactNode } from "react";

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <section className="page-hero"><div className="section-label">{label}</div><h1>{title}</h1><p>{children}</p></section>;
}
