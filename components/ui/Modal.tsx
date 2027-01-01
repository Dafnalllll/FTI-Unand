"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export type ModalSize = "md" | "lg" | "xl";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  headerMeta?: ReactNode;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  closeLabel?: string;
  onPrev?: () => void;
  onNext?: () => void;
  size?: ModalSize;
  children: ReactNode;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  md: "max-w-3xl",
  lg: "max-w-4xl",
  xl: "max-w-5xl",
};

export default function Modal({
  isOpen,
  onClose,
  headerMeta,
  ariaLabel,
  ariaLabelledBy,
  closeLabel,
  onPrev,
  onNext,
  size = "lg",
  children,
}: ModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev?.();
      if (event.key === "ArrowRight") onNext?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            className={`relative my-auto flex w-full flex-col overflow-hidden border border-white/20 bg-[#111111]/92 text-white shadow-2xl ${SIZE_CLASSES[size]}`}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Unified Top Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/20 px-4 py-3 sm:px-5">
              <div className="min-w-0 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
                {headerMeta}
              </div>

              <button
                type="button"
                onClick={onClose}
                autoFocus
                aria-label={closeLabel ?? t("Tutup")}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
