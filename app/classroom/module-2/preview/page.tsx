import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Module 2 · English proficiency and teaching foundations", robots: { index: false, follow: false } };

export default function ModuleTwoPreviewPage() { redirect("/classroom/module-2"); }
