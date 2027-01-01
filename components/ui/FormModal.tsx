"use client";

import { useEffect, useId, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type FormModalSize = "sm" | "md" | "lg" | "xl";

export interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: ReactNode;
  badge?: string;
  size?: FormModalSize;
  footer?: ReactNode;
  children: ReactNode;
}

const SIZE_CLASSES: Record<FormModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-xl",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export default function FormModal({
  isOpen,
  onClose,
  title,
  subtitle,
  badge,
  size = "md",
  footer,
  children,
}: FormModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            className={`my-auto flex w-full flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white text-slate-950 shadow-[0_24px_60px_rgba(15,23,42,0.22)] ${SIZE_CLASSES[size]}`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div className="min-w-0">
                {badge && (
                  <p className="mb-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    {badge}
                  </p>
                )}
                <h2
                  id={titleId}
                  className="truncate text-base font-black text-slate-950"
                >
                  {title}
                </h2>
                {subtitle && (
                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    {subtitle}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
              {children}
            </div>

            {/* Optional Footer */}
            {footer && (
              <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-3.5">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
