"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface FooterNavItemProps {
  href?: string;
  label: string;
  children?: {
    label: string;
    href: string;
  }[];
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function FooterNavItem({
  href,
  label,
  children,
  isOpen = false,
  onToggle,
}: FooterNavItemProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;

    const navbarHeight = 120;
    const y =
      section.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  const isActive = href
    ? pathname === href || pathname.startsWith(href + "/")
    : Boolean(
        children?.some(
          (child) =>
            !child.href.startsWith("/#") &&
            (pathname === child.href || pathname.startsWith(child.href + "/")),
        ),
      );

  const labelClass = `
    text-sm font-medium transition-colors duration-200 cursor-pointer
    ${isActive || isOpen ? "text-white" : "text-slate-300 hover:text-white"}
  `;

  return (
    <div className="w-full">
      <div className="flex items-center gap-1.5">
        {href ? (
          <>
            <Link href={href} className={labelClass}>
              {t(label)}
            </Link>
            {children && (
              <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-label={t(label)}
                className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-white" : ""
                  }`}
                />
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className={`inline-flex items-center gap-1.5 ${labelClass}`}
          >
            <span>{t(label)}</span>
            {children && (
              <ChevronDown
                size={13}
                className={`text-slate-400 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-white" : ""
                }`}
              />
            )}
          </button>
        )}
      </div>

      {/* Smooth Downward Submenu */}
      <AnimatePresence initial={false}>
        {children && isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-2 space-y-1.5 border-l border-white/25 pl-3">
              {children.map((child) => {
                const isChildActive =
                  !child.href.startsWith("/#") &&
                  (pathname === child.href ||
                    pathname.startsWith(child.href + "/"));

                return (
                  <button
                    key={child.href}
                    type="button"
                    onClick={() => {
                      if (child.href.startsWith("/#")) {
                        const id = child.href.replace("/#", "");
                        if (pathname === "/") {
                          scrollToSection(id);
                        } else {
                          router.push(child.href);
                        }
                        return;
                      }
                      router.push(child.href);
                    }}
                    className={`block w-full cursor-pointer text-left text-xs transition-colors duration-200 ${
                      isChildActive
                        ? "font-semibold text-white"
                        : "text-slate-300/85 hover:text-white"
                    }`}
                  >
                    {t(child.label)}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
