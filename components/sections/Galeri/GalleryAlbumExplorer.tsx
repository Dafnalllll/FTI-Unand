"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarDays, Camera } from "lucide-react";
import {
  AlbumCard,
  AlbumRowItem,
  type GalleryAlbum,
} from "@/components/card/galeri";
import { useLanguage } from "@/lib/i18n";

interface GalleryAlbumExplorerProps {
  albums: GalleryAlbum[];
  onSelectCategory: (category: string) => void;
}

export default function GalleryAlbumExplorer({
  albums,
  onSelectCategory,
}: GalleryAlbumExplorerProps) {
  const { t } = useLanguage();
  const [hoveredAlbumId, setHoveredAlbumId] = useState<number>(
    albums[0]?.id ?? 0,
  );

  const activeAlbum = useMemo(() => {
    if (albums.length === 0) return null;
    return albums.find((item) => item.id === hoveredAlbumId) ?? albums[0];
  }, [albums, hoveredAlbumId]);

  const activeAlbumIndex = useMemo(() => {
    if (!activeAlbum) return 0;
    return Math.max(
      0,
      albums.findIndex((item) => item.id === activeAlbum.id),
    );
  }, [activeAlbum, albums]);

  return (
    <div role="tabpanel" aria-label={t("Album Kegiatan")} className="mt-6">
      {albums.length > 0 ? (
        <>
          {/* Desktop Interactive Split List-to-Preview */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#171717] pb-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#444444]">
                <span>{t("Indeks Album")}</span>
                <span className="font-mono">
                  {String(albums.length).padStart(2, "0")}{" "}
                  {t("Album Kegiatan")}
                </span>
              </div>

              <div>
                {albums.map((album, index) => (
                  <AlbumRowItem
                    key={album.id}
                    album={album}
                    index={index}
                    isActive={activeAlbum?.id === album.id}
                    onHover={() => setHoveredAlbumId(album.id)}
                    onSelect={() => onSelectCategory(album.category)}
                  />
                ))}
              </div>
            </div>

            {/* Sticky Preview Viewport */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              {activeAlbum && (
                <div className="border border-[#171717] p-3">
                  <div className="mb-2.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-[#444444]">
                    <span>{t("Pratinjau Aktif")}</span>
                    <span className="font-mono text-[#171717]">
                      IDX {"//"}{" "}
                      {String(activeAlbumIndex + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative h-[320px] w-full overflow-hidden border border-[#171717]/20">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeAlbum.id}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{
                          duration: 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activeAlbum.image}
                          alt={t(activeAlbum.title)}
                          fill
                          loading="eager"
                          sizes="40vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#444444]">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={12} aria-hidden="true" />
                        {t(activeAlbum.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Camera size={12} aria-hidden="true" />
                        {activeAlbum.photoCount} {t("Foto")}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-black leading-tight tracking-[-0.03em]">
                      {t(activeAlbum.title)}
                    </h3>

                    <button
                      type="button"
                      onClick={() => onSelectCategory(activeAlbum.category)}
                      className="mt-4 inline-flex cursor-pointer items-center gap-2 border-b border-[#171717] pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#171717] transition-opacity hover:opacity-70"
                    >
                      {t("Lihat Foto Kategori Ini")}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile & Tablet Swiss Album Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:hidden">
            {albums.map((album, index) => (
              <AlbumCard
                key={album.id}
                album={album}
                index={index}
                onSelect={() => onSelectCategory(album.category)}
              />
            ))}
          </div>
        </>
      ) : (
        <p className="border border-dashed border-[#171717]/40 py-14 text-center text-sm text-[#444444]">
          {t("Belum ada album untuk pilihan kategori dan tahun ini.")}
        </p>
      )}
    </div>
  );
}
