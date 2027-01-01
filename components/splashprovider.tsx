"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import Loading from "@/components/ui/Loading";

interface SplashProviderProps {
  children: React.ReactNode;
}

export default function SplashProvider({ children }: SplashProviderProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isNavigating, setIsNavigating] = useState(false);
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2900);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isLoading ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    const startNavigation = () => {
      setIsNavigating(true);
      if (fallbackTimer) clearTimeout(fallbackTimer);
      // Keep the indicator from getting stuck if a link is canceled or external.
      fallbackTimer = setTimeout(() => setIsNavigating(false), 12_000);
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        link.origin !== window.location.origin ||
        link.pathname === window.location.pathname
      ) return;

      startNavigation();
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [isLoading]);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    if (isLoading) return;

    // Covers programmatic navigation and browser back/forward too.
    setIsNavigating(true);
    const timer = setTimeout(() => setIsNavigating(false), 700);
    return () => clearTimeout(timer);
  }, [pathname, isLoading]);

  return (
    <>
      <div
        className={`transition-all duration-700 ease-out ${
          isLoading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {children}
      </div>

      <AnimatePresence>{isLoading && <Loading key="splash" />}</AnimatePresence>

      <AnimatePresence>
        {isNavigating && !isLoading && <Loading key="navigation" />}
      </AnimatePresence>
    </>
  );
}
