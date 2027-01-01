"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Camera, Expand } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export type GalleryAlbum = {
  id: number;
  category: string;
  date: string;
  year: string;
  title: string;
  image: string;
  photoCount: number;
};

export type GalleryPhoto = {
  id: number;
  category: string;
  year: string;
  title: string;
  image: string;
};

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function AlbumRowItem({
  album,
  index,
  isActive,
  onHover,
  onSelect,
}: {
  album: GalleryAlbum;
  index: number;
  isActive: boolean;
  onHover: () => void;
  onSelect: () => void;
}) {
  const { t } = useLanguage();

  return (
    <motion.button
      type="button"
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={onSelect}
      animate={{ x: isActive ? 6 : 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative grid w-full grid-cols-[44px_minmax(0,1fr)_auto] items-start gap-4 border-b border-[#171717]/25 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
        isActive ? "border-[#171717]" : "hover:border-[#171717]/60"
      }`}
    >
      <span
        className={`pt-0.5 font-mono text-xs font-bold tracking-[0.14em] transition-colors ${
          isActive ? "text-[#171717]" : "text-[#171717]/45"
        }`}
      >
        {formatIndex(index)}
      </span>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-bold uppercase tracking-[0.16em]">
          <span
            className={`px-2 py-0.5 transition-colors ${
              isActive
                ? "bg-[#171717] text-white"
                : "border border-[#171717]/30 text-[#171717]"
            }`}
          >
            {t(album.category)}
          </span>
          <span className="text-[#171717]/40">/</span>
          <span className="text-[#444444]">{t(album.date)}</span>
        </div>

        <h3 className="mt-2.5 text-[clamp(1.1rem,1.9vw,1.45rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#171717]">
          {t(album.title)}
        </h3>
      </div>

      <div className="flex flex-col items-end gap-2 pl-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#444444]">
          <Camera size={12} aria-hidden="true" />
          {album.photoCount} {t("Foto")}
        </span>
        <span
          className={`flex h-8 w-8 items-center justify-center border transition-all duration-200 ${
            isActive
              ? "border-[#171717] bg-[#171717] text-white"
              : "border-[#171717]/30 text-[#171717] group-hover:border-[#171717]"
          }`}
        >
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </motion.button>
  );
}

export function AlbumCard({
  album,
  index = 0,
  onSelect,
  className = "",
}: {
  album: GalleryAlbum;
  index?: number;
  onSelect?: () => void;
  className?: string;
}) {
  const { t } = useLanguage();

  return (
    <article
      onClick={onSelect}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      className={`group relative min-h-[250px] overflow-hidden border border-[#171717]/35 transition-colors hover:border-[#171717] ${
        onSelect ? "cursor-pointer" : ""
      } ${className}`}
    >
      <Image
        src={album.image}
        alt={t(album.title)}
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

      <span className="absolute left-3 top-3 border border-white/40 bg-black/55 px-2 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-white backdrop-blur-xs">
        {formatIndex(index)} {"//"} {t(album.category)}
      </span>

      <div className="absolute bottom-0 left-0 right-0 p-4 text-white sm:p-5">
        <h3 className="max-w-2xl text-lg font-bold leading-tight tracking-[-0.025em] sm:text-xl">
          {t(album.title)}
        </h3>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/25 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={12} aria-hidden="true" />
            {t(album.date)}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Camera size={12} aria-hidden="true" />
            {album.photoCount} {t("Foto")}
          </span>
        </div>
      </div>
    </article>
  );
}

export function PhotoCard({
  photo,
  index = 0,
  onSelect,
  className = "",
}: {
  photo: GalleryPhoto;
  index?: number;
  onSelect?: (photo: GalleryPhoto) => void;
  className?: string;
}) {
  const { t } = useLanguage();

  return (
    <motion.figure
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden border border-[#171717]/30 transition-colors hover:border-[#171717] ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect?.(photo)}
        aria-label={`${t("Buka pratinjau")}: ${t(photo.title)}`}
        className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
      >
        <Image
          src={photo.image}
          alt={t(photo.title)}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />

        <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/25" />

        <span className="pointer-events-none absolute left-2.5 top-2.5 border border-white/35 bg-black/55 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-white backdrop-blur-xs">
          {formatIndex(index)}
        </span>

        <span className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center border border-white/40 bg-black/55 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
          <Expand size={13} aria-hidden="true" />
        </span>

        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full border-t border-white/20 bg-[#171717]/85 px-3 py-2.5 text-white backdrop-blur-md transition-transform duration-300 group-hover:translate-y-0">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white/70">
            {t(photo.category)} {"//"} {photo.year}
          </p>
          <p className="mt-0.5 line-clamp-1 text-xs font-semibold leading-snug">
            {t(photo.title)}
          </p>
        </figcaption>
      </button>
    </motion.figure>
  );
}
