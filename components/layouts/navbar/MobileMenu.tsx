"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { navigation } from "@/data/navigation";
import { useLanguage } from "@/lib/i18n";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const { t } = useLanguage();
  const close = useCallback(() => setOpen(false), []);

  // Close on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) close();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [close]);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  return (
    <div className="lg:hidden">
      {/* ── Toggle Button ── */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="
          relative flex items-center justify-center
          w-10 h-10 rounded-full
          text-gray-100 hover:bg-slate-100
          transition-colors duration-200
        "
        aria-label={open ? t("Tutup menu") : t("Buka menu")}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={20} />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu size={20} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* ── Overlay ── */}
      {/* ── Menu Panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="
            fixed inset-0 z-60 flex h-dvh w-screen flex-col
            overflow-hidden bg-gray-700 text-white
          "
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label={t("Menu navigasi")}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex shrink-0 items-center justify-between px-5 pb-2 pt-[max(env(safe-area-inset-top),1rem)]">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                {t("Menu")}
              </span>
              <div className="flex items-center gap-3">
                <LanguageSwitcher />
                <button
                  onClick={close}
                  className="
                  w-10 h-10
                  flex items-center justify-center
                  rounded-full
                  bg-slate-100
                  text-slate-600
                  hover:bg-slate-200
                  hover:text-slate-900
                  transition-all duration-200
                "
                  aria-label={t("Close Menu")}
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            {/* Search Bar */}
            <motion.div
              className="shrink-0 px-6 pb-4 pt-3"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="
                  relative
                  w-24 h-24
                  overflow-hidden
                  shrink-0
                "
                >
                  <Image
                    src="/icons/Logo FTI 2.webp"
                    alt={t("Logo FTI")}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-black">
                    {t("Fakultas Teknologi Informasi")}
                  </h3>

                  <p className="text-xs text-white">{t("Universitas Andalas")}</p>
                </div>
              </div>
            </motion.div>

            {/* Menu Items */}
            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-4">
              {navigation.map((item, index) => {
                const isActive = item.href
                  ? pathname === item.href ||
                    pathname.startsWith(item.href + "/")
                  : Boolean(
                      item.children?.some(
                        (child) =>
                          !child.href.startsWith("/#") &&
                          (pathname === child.href ||
                            pathname.startsWith(child.href + "/")),
                      ),
                    );

                const isExpanded = expanded === item.label;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.08 + index * 0.05,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {/* Menu Utama */}
                    {item.children ? (
                      <button
                        onClick={() =>
                          setExpanded(isExpanded ? null : item.label)
                        }
                        className={`
                        w-full
                        group flex items-center justify-between
                        px-4 py-4
                        rounded-2xl
                        mb-2
                        transition-all duration-300
                        ${
                          isActive
                            ? "bg-slate-900 text-white shadow-lg"
                            : "bg-white text-slate-700 hover:bg-slate-50 hover:shadow-md"
                        }
                      `}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`
                            w-1.5 h-1.5 rounded-full shrink-0
                            ${isActive ? "bg-white" : "bg-slate-300"}
                          `}
                          />
                          <span>{t(item.label)}</span>
                        </div>

                        <ChevronDown
                          size={16}
                          className={`
                          transition-transform duration-300
                          ${isExpanded ? "rotate-180" : ""}
                        `}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={close}
                        className={`
                        group flex items-center justify-between
                        px-4 py-4
                        rounded-2xl
                        mb-2
                        transition-all duration-300
                        ${
                          isActive
                            ? "bg-slate-900 text-white shadow-lg"
                            : "bg-white text-slate-700 hover:bg-slate-50 hover:shadow-md"
                        }
                    `}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`
                            w-1.5 h-1.5 rounded-full shrink-0
                            ${isActive ? "bg-white" : "bg-slate-300"}
                          `}
                          />
                          <span>{t(item.label)}</span>
                        </div>

                        <ChevronRight size={14} />
                      </Link>
                    )}

                    {/* Submenu */}
                    {item.children && isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        className="overflow-hidden ml-4 mb-3"
                      >
                        {item.children.map((child) => {
                          const isChildActive =
                            pathname === child.href ||
                            pathname.startsWith(child.href + "/");

                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={close}
                              className={`
                              flex items-center gap-3
                              px-4 py-3
                              rounded-xl
                              text-sm
                              transition-all duration-300

                              ${
                                isChildActive
                                  ? "bg-white text-slate-900 shadow-md"
                                  : "text-white hover:bg-white/10"
                              }
                            `}
                            >
                              <span
                                className={`
                                w-2 h-2 rounded-full
                                ${isChildActive ? "bg-black" : "bg-white/40"}
                              `}
                              />

                              <span>{t(child.label)}</span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </nav>

            {/* Contact Button */}
            <div className="shrink-0 px-6 pb-[max(env(safe-area-inset-bottom),1.5rem)]">
              <Button>{t("Hubungi Kami")}</Button>
            </div>

            {/* Bottom accent */}
            <motion.div
              className="h-1 bg-linear-to-r from-gray-400 via-gray-300 to-gray-400"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.35, duration: 0.4, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
