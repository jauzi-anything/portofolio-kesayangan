import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { adminEnabled } from "@/lib/admin-flag";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  // While admin is off, keep the 404 page from revealing that /admin exists.
  return adminEnabled() ? { title: "Admin", robots: { index: false, follow: false } } : { robots: { index: false, follow: false } };
}

async function AdminGate({ children }: { children: React.ReactNode }) {
  await connection();
  if (!adminEnabled()) notFound();
  return <>{children}</>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg">
      <Suspense fallback={null}>
        <AdminGate>{children}</AdminGate>
      </Suspense>
    </div>
  );
}
