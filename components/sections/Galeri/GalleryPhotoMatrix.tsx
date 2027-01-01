"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PhotoCard, type GalleryPhoto } from "@/components/card/galeri";
import { GALLERY_PHOTO_TILE_SIZES } from "@/data/galeri";
import { useLanguage } from "@/lib/i18n";

interface GalleryPhotoMatrixProps {
  activeTab: "albums" | "photos";
  category: string;
  photos: GalleryPhoto[];
  onSwitchToPhotosTab: () => void;
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

export default function GalleryPhotoMatrix({
  activeTab,
  category,
  photos,
  onSwitchToPhotosTab,
  onSelectPhoto,
}: GalleryPhotoMatrixProps) {
  const { t } = useLanguage();

  return (
    <section
      id="foto"
      role={activeTab === "photos" ? "tabpanel" : undefined}
      aria-label={t("Matriks Foto Kegiatan")}
      className={
        activeTab === "albums"
          ? "mt-16 border-t-[3px] border-[#171717] pt-10"
          : "pt-8"
      }
    >
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#444444]">
            02 {"//"} {t("Dokumentasi Terbaru")}
          </p>
          <h2 className="mt-2 text-[clamp(1.85rem,3.6vw,2.8rem)] font-black leading-[0.95] tracking-[-0.045em]">
            {t("Matriks Foto Kegiatan")}
          </h2>
          <p className="mt-2 max-w-xl text-xs leading-6 text-[#444444] sm:text-sm">
            {t(
              "Klik foto mana saja untuk melihat tampilan penuh dengan navigasi keyboard.",
            )}
          </p>
        </div>

        {activeTab === "albums" && (
          <button
            type="button"
            onClick={onSwitchToPhotosTab}
            className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 border-b border-[#171717] pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#171717] transition-opacity hover:opacity-70"
          >
            {t("Lihat Semua Foto")}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        )}
      </div>

      {photos.length > 0 ? (
        <motion.div
          layout
          className="grid auto-rows-[120px] grid-cols-2 gap-2.5 sm:auto-rows-[140px] sm:grid-cols-5 sm:gap-3"
        >
          <AnimatePresence mode="popLayout">
            {photos.map((photo, index) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                index={index}
                onSelect={onSelectPhoto}
                className={
                  category === "Semua"
                    ? (GALLERY_PHOTO_TILE_SIZES[photo.id - 1] ?? "")
                    : index === 0
                      ? "col-span-2 row-span-2"
                      : ""
                }
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <p className="border border-dashed border-[#171717]/40 py-14 text-center text-sm text-[#444444]">
          {t("Belum ada foto untuk pilihan kategori dan tahun ini.")}
        </p>
      )}
    </section>
  );
}
