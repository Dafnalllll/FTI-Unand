"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { GalleryPhoto } from "@/components/card/galeri";
import Modal from "@/components/ui/Modal";
import { useLanguage } from "@/lib/i18n";

interface GalleryLightboxProps {
  photo: GalleryPhoto | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function GalleryLightbox({
  photo,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const { t } = useLanguage();

  const headerMeta = photo ? (
    <span className="flex flex-wrap items-center gap-3">
      <span>
        {String(currentIndex + 1).padStart(2, "0")} /{" "}
        {String(totalCount).padStart(2, "0")}
      </span>
      <span className="text-white/35">|</span>
      <span>
        {t(photo.category)} {"//"} {photo.year}
      </span>
    </span>
  ) : null;

  return (
    <Modal
      isOpen={Boolean(photo)}
      onClose={onClose}
      onPrev={onPrev}
      onNext={onNext}
      size="xl"
      headerMeta={headerMeta}
      ariaLabel={photo ? t(photo.title) : undefined}
      closeLabel={t("Tutup pratinjau foto")}
    >
      {photo && (
        <>
          {/* Image Stage */}
          <div className="relative h-[55vh] w-full overflow-hidden sm:h-[65vh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={photo.image}
                  alt={t(photo.title)}
                  fill
                  loading="eager"
                  sizes="90vw"
                  className="object-contain p-2 sm:p-4"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Caption & Controls */}
          <div className="flex flex-col gap-3 border-t border-white/20 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-sm font-semibold leading-snug text-white sm:text-base">
              {t(photo.title)}
            </p>

            {totalCount > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label={t("Foto sebelumnya")}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-white/30 px-3 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-white hover:text-[#171717]"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label={t("Foto selanjutnya")}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-white/30 px-3 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-white hover:text-[#171717]"
                >
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </Modal>
  );
}
