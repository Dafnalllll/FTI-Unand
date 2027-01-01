"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  FileText,
  Home,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  code: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

const ADMIN_NAV: NavItem[] = [
  {
    code: "01",
    label: "Surat & Dokumen",
    href: "/admin/surat",
    icon: FileText,
  },
  {
    code: "02",
    label: "Program",
    href: "/admin/program",
    icon: Briefcase,
  },
];

const CHAMFER_CLIP =
  "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px))";

const ITEM_CLIP =
  "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))";

function SidebarCircuitPattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle micro grid */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Vertical IT circuit traces */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 260 800"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M36 0 L36 165 L58 187 L58 430 L34 454 L34 800"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />
        <path
          d="M224 0 L224 260 L198 286 L198 560 L224 586 L224 800"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
        <circle cx="58" cy="187" r="3" fill="rgba(251,191,36,0.65)" />
        <circle cx="198" cy="286" r="2.5" fill="rgba(255,255,255,0.28)" />
        <circle cx="34" cy="454" r="2.5" fill="rgba(255,255,255,0.24)" />
        <circle cx="198" cy="560" r="3" fill="rgba(251,191,36,0.45)" />
      </svg>

      {/* Subtle corner glow */}
      <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="absolute -bottom-16 -left-14 h-40 w-40 rounded-full bg-white/6 blur-3xl" />
    </div>
  );
}

interface AdminSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarChassis({
  collapsed,
  onNavigate,
  isMobile = false,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
  isMobile?: boolean;
}) {
  const pathname = usePathname();
  const isCompact = !isMobile && collapsed;

  return (
    <div
      style={isMobile ? undefined : { clipPath: CHAMFER_CLIP }}
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#121417] text-white shadow-[0_20px_50px_rgba(15,23,42,0.32)]"
    >
      <SidebarCircuitPattern />

      {/* Decorative top-right bevel accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-b border-l border-amber-400/40 bg-amber-400/10"
        style={{ clipPath: "polygon(0 0, 100% 100%, 100% 0)" }}
      />

      {/* Brand Header */}
      <div
        className={`relative z-10 flex items-center border-b border-dashed border-white/12 px-4 py-5 ${
          isCompact ? "justify-center" : "justify-between"
        }`}
      >
        <Link
          href="/admin/surat"
          onClick={onNavigate}
          className="group flex min-w-0 items-center gap-3.5"
        >
          <div
            style={{ clipPath: ITEM_CLIP }}
            className={`flex shrink-0 items-center justify-center bg-white/10 p-1.5 ring-1 ring-white/15 transition group-hover:bg-white/15 ${
              isCompact ? "h-12 w-12" : "h-14 w-14"
            }`}
          >
            <Image
              src="/icons/Logo FTI.webp"
              alt="Logo FTI UNAND"
              width={isCompact ? 38 : 44}
              height={isCompact ? 38 : 44}
              className="object-contain"
            />
          </div>

          {!isCompact && (
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300/90">
                  ADMIN // FTI
                </span>
              </div>
              <p className="mt-0.5 truncate text-base font-black tracking-tight text-white">
                FTI UNAND
              </p>
            </div>
          )}
        </Link>

        {isMobile && onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Tutup menu"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav
        aria-label="Navigasi Admin"
        className="relative z-10 flex-1 overflow-y-auto px-3 py-6"
      >
        {!isCompact && (
          <div className="mb-3 flex items-center justify-between px-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
              NAVIGASI
            </span>
            <span className="font-mono text-[10px] text-white/25">
              {String(ADMIN_NAV.length).padStart(2, "0")}
            </span>
          </div>
        )}

        <ul className="space-y-2">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  title={isCompact ? item.label : undefined}
                  className={`group relative flex items-center py-3 text-xs font-bold transition-colors duration-200 ${
                    isCompact ? "justify-center px-0" : "justify-between px-3.5"
                  } ${
                    isActive
                      ? "text-slate-950"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="admin-sidebar-active"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      style={{ clipPath: ITEM_CLIP }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.28)]"
                    />
                  ) : (
                    <span
                      style={{ clipPath: ITEM_CLIP }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 bg-white/0 transition-colors duration-200 group-hover:bg-white/8"
                    />
                  )}

                  {/* Amber notch on active item */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 z-10 h-5 w-1 -translate-y-1/2 rounded-r-full bg-amber-400"
                    />
                  )}

                  <span className="relative z-10 flex min-w-0 items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                    {!isCompact && (
                      <span className="truncate tracking-wide">
                        {item.label}
                      </span>
                    )}
                  </span>

                  {!isCompact && (
                    <span
                      className={`relative z-10 font-mono text-[10px] font-bold ${
                        isActive ? "text-slate-400" : "text-white/30"
                      }`}
                    >
                      {item.code}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Dock */}
      <div className="relative z-10 border-t border-dashed border-white/12 p-3">
        <div
          className={
            isCompact ? "flex flex-col gap-2" : "grid grid-cols-2 gap-2"
          }
        >
          <Link
            href="/layanan/download"
            title="Halaman Download"
            style={{ clipPath: ITEM_CLIP }}
            className="flex h-10 items-center justify-center gap-1.5 bg-white/8 px-2.5 text-[11px] font-bold text-white/85 transition hover:bg-amber-400 hover:text-slate-950"
          >
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            {!isCompact && <span>Download</span>}
          </Link>

          <Link
            href="/"
            title="Beranda Publik"
            style={{ clipPath: ITEM_CLIP }}
            className="flex h-10 items-center justify-center gap-1.5 bg-white/8 px-2.5 text-[11px] font-bold text-white/75 transition hover:bg-white hover:text-slate-950"
          >
            <Home className="h-3.5 w-3.5 shrink-0" />
            {!isCompact && <span>Beranda</span>}
          </Link>
        </div>

        {!isCompact && (
          <p className="mt-3 text-center font-mono text-[10px] tracking-[0.16em] text-white/30">
            FTI · UNAND
          </p>
        )}
      </div>
    </div>
  );
}

export function AdminMobileHeader({
  onOpenMobile,
}: {
  onOpenMobile: () => void;
}) {
  return (
    <header className="sticky top-3 z-30 mx-4 mt-3 lg:hidden">
      <div
        style={{ clipPath: ITEM_CLIP }}
        className="flex h-14 items-center justify-between bg-[#121417] px-3.5 text-white shadow-lg"
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMobile}
            aria-label="Buka menu sidebar"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em]">
              ADMIN // FTI
            </span>
          </div>
        </div>

        <Link
          href="/layanan/download"
          className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-amber-400 hover:text-slate-950"
        >
          <span>Download</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </header>
  );
}

export default function AdminSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Fixed/Sticky Floating Chamfered Desktop Sidebar */}
      <aside
        className={`fixed left-4 top-4 z-30 hidden h-[calc(100vh-2rem)] transition-[width] duration-300 ease-out lg:block ${
          collapsed ? "w-[78px]" : "w-[260px]"
        }`}
      >
        <div className="relative h-full w-full">
          <SidebarChassis collapsed={collapsed} />

          {/* Floating Collapse Notch on the Right Edge */}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Perbesar sidebar" : "Perkecil sidebar"}
            className="absolute -right-3.5 top-16 z-20 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 border-[#9ca3af] bg-[#121417] text-white shadow-md transition hover:scale-105 hover:bg-amber-400 hover:text-slate-950"
          >
            {collapsed ? (
              <ChevronRight className="h-3.5 w-3.5" />
            ) : (
              <ChevronLeft className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </aside>

      {/* Fullscreen Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="fixed inset-0 z-50 h-dvh w-full lg:hidden"
          >
            <SidebarChassis
              collapsed={false}
              onNavigate={onCloseMobile}
              isMobile
            />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
