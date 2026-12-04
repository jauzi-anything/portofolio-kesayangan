import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminEnabled } from "@/lib/admin-flag";

export function generateMetadata(): Metadata {
  // While admin is off, keep the 404 page from revealing that /admin exists.
  return adminEnabled() ? { title: "Admin", robots: { index: false, follow: false } } : { robots: { index: false, follow: false } };
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!adminEnabled()) notFound();
  return <div className="min-h-screen bg-bg">{children}</div>;
}
