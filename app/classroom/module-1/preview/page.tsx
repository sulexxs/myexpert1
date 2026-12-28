import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Module 1 · Teaching setup and equipment", robots: { index: false, follow: false } };

export default function ModuleOnePreviewPage() {
  redirect("/classroom/module-1");
}
