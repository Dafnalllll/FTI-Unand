"use client";

import { useState } from "react";
import AdminSidebar, {
  AdminMobileHeader,
} from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-transparent text-slate-950 [font-family:var(--font-jakarta),Arial,sans-serif]">
      <AdminSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {/* Desktop Spacer matching fixed floating sidebar width + breathing room */}
      <div
        aria-hidden="true"
        className={`hidden shrink-0 transition-[width] duration-300 ease-out lg:block ${
          collapsed ? "w-[98px]" : "w-[280px]"
        }`}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminMobileHeader onOpenMobile={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 md:px-6 lg:px-7">{children}</main>
      </div>
    </div>
  );
}
