"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Camera, Grid2X2 } from "lucide-react";
import { gallerySpotlightSlides } from "@/data/galeri";
import { useLanguage } from "@/lib/i18n";

interface GalleryHeroProps {
  totalAlbums: number;
  totalPhotos: number;
  onExploreAlbums: () => void;
  onViewAllPhotos: () => void;
}

export default function GalleryHero({
  totalAlbums,
  totalPhotos,
  onExploreAlbums,
  onViewAllPhotos,
}: GalleryHeroProps) {
  const { t } = useLanguage();
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const currentSpotlight = gallerySpotlightSlides[spotlightIndex];

  return (
    <section className="mx-auto max-w-7xl px-5 pb-10 pt-8 lg:px-8 lg:pb-14 lg:pt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#171717]/30 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em]">
        <span>{t("FTI UNAND / VISUAL ARCHIVE")}</span>
        <span className="font-mono text-[#444444]">
          {String(totalAlbums).padStart(2, "0")} {t("Album Kegiatan")} {"//"}{" "}
          {String(totalPhotos).padStart(2, "0")} {t("Foto")}
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-stretch lg:gap-10">
        <div className="flex min-w-0 flex-col justify-between">
          <div>
            <h1 className="max-w-xl text-[clamp(2.75rem,6.5vw,4.6rem)] font-black leading-[0.88] tracking-[-0.06em]">
              {t("ARSIP VISUAL & MOMEN FTI")}
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#444444] sm:text-base">
              {t(
                "Kumpulan dokumentasi kegiatan akademik, kemahasiswaan, penelitian, dan berbagai aktivitas Fakultas Teknologi Informasi Universitas Andalas.",
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#arsip"
                onClick={onExploreAlbums}
                className="inline-flex items-center gap-2.5 border border-[#171717] bg-[#171717] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-transparent hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                {t("Jelajahi Arsip")}
                <ArrowDownRight size={15} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onViewAllPhotos}
                className="inline-flex cursor-pointer items-center gap-2 border-b border-[#171717] pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#171717] transition-opacity hover:opacity-70"
              >
                {t("Lihat Semua Foto")}
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 border-t border-[#171717] pt-5">
            <div className="border-r border-[#171717]/25 pr-4">
              <p className="font-mono text-2xl font-black tracking-[-0.04em] sm:text-3xl">
                1.200+
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#444444]">
                <Camera size={13} aria-hidden="true" />
                {t("Foto Dokumentasi")}
              </p>
            </div>
            <div className="pl-5">
              <p className="font-mono text-2xl font-black tracking-[-0.04em] sm:text-3xl">
                80+
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#444444]">
                <Grid2X2 size={13} aria-hidden="true" />
                {t("Album Kegiatan")}
              </p>
            </div>
          </div>
        </div>

        {/* KINETIC SPOTLIGHT FRAME */}
        <div className="relative flex flex-col border border-[#171717] p-2.5 sm:p-3">
          <span className="pointer-events-none absolute -left-px -top-px h-3.5 w-3.5 border-l-2 border-t-2 border-[#171717]" />
          <span className="pointer-events-none absolute -right-px -top-px h-3.5 w-3.5 border-r-2 border-t-2 border-[#171717]" />
          <span className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[#171717]" />
          <span className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[#171717]" />

          <div className="relative h-[260px] w-full flex-1 overflow-hidden sm:h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSpotlight.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={currentSpotlight.image}
                  alt={t(currentSpotlight.title)}
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-4 text-white sm:p-5">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
                      {t("Sorotan")} {currentSpotlight.id} {"//"}{" "}
                      {t(currentSpotlight.category)}
                    </p>
                    <p className="mt-1 text-base font-bold leading-snug sm:text-lg">
                      {t(currentSpotlight.title)}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {gallerySpotlightSlides.map((slide, index) => {
              const isSelected = index === spotlightIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onMouseEnter={() => setSpotlightIndex(index)}
                  onClick={() => setSpotlightIndex(index)}
                  className={`flex cursor-pointer items-center justify-between border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-[#171717]/25 text-[#171717] hover:border-[#171717]"
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em]">
                    {slide.id}
                  </span>
                  <span className="hidden truncate pl-2 text-[10px] font-bold uppercase tracking-[0.08em] sm:inline">
                    {t(slide.category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
