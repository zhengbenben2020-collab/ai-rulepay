"use client";

import { Sidebar } from "@/components/layout";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#0a0f1a]">
      <Sidebar />
      <main className="flex-1 min-h-screen overflow-hidden">
        {children}
      </main>
    </div>
  );
}
