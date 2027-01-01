"use client";

import { useCallback, useMemo, useState } from "react";
import GalleryAlbumExplorer from "@/components/sections/Galeri/GalleryAlbumExplorer";
import GalleryFilterBar from "@/components/sections/Galeri/GalleryFilterBar";
import GalleryHero from "@/components/sections/Galeri/GalleryHero";
import GalleryLightbox from "@/components/sections/Galeri/GalleryLightbox";
import GalleryPhotoMatrix from "@/components/sections/Galeri/GalleryPhotoMatrix";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  GALLERY_CATEGORIES,
  GALLERY_YEAR_OPTIONS,
  galleryAlbums,
  galleryPhotos,
} from "@/data/galeri";

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<"albums" | "photos">("albums");
  const [category, setCategory] = useState("Semua");
  const [year, setYear] = useState("Semua Tahun");
  const [lightboxPhotoId, setLightboxPhotoId] = useState<number | null>(null);

  const filteredAlbums = useMemo(
    () =>
      galleryAlbums.filter(
        (album) =>
          (category === "Semua" || album.category === category) &&
          (year === "Semua Tahun" || album.year === year),
      ),
    [category, year],
  );

  const filteredPhotos = useMemo(
    () =>
      galleryPhotos.filter(
        (photo) =>
          (category === "Semua" || photo.category === category) &&
          (year === "Semua Tahun" || photo.year === year),
      ),
    [category, year],
  );

  const lightboxIndex = useMemo(() => {
    if (lightboxPhotoId === null) return -1;
    return filteredPhotos.findIndex((photo) => photo.id === lightboxPhotoId);
  }, [filteredPhotos, lightboxPhotoId]);

  const activeLightboxPhoto =
    lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;

  const closeLightbox = useCallback(() => setLightboxPhotoId(null), []);

  const showPrevPhoto = useCallback(() => {
    if (filteredPhotos.length === 0 || lightboxIndex < 0) return;
    const prevIndex =
      (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setLightboxPhotoId(filteredPhotos[prevIndex].id);
  }, [filteredPhotos, lightboxIndex]);

  const showNextPhoto = useCallback(() => {
    if (filteredPhotos.length === 0 || lightboxIndex < 0) return;
    const nextIndex = (lightboxIndex + 1) % filteredPhotos.length;
    setLightboxPhotoId(filteredPhotos[nextIndex].id);
  }, [filteredPhotos, lightboxIndex]);

  const openAlbumCategoryPhotos = useCallback((albumCategory: string) => {
    setCategory(albumCategory);
    setActiveTab("photos");
  }, []);

  const handleViewAllPhotos = useCallback(() => {
    setActiveTab("photos");
    document.getElementById("arsip")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <main className="min-h-screen text-[#171717] [font-family:var(--font-jakarta),Arial,sans-serif] [&_h1]:[font-family:var(--font-jakarta),sans-serif] [&_h2]:[font-family:var(--font-jakarta),sans-serif] [&_h3]:[font-family:var(--font-jakarta),sans-serif]">
      <div className="mx-auto max-w-7xl px-5 pt-32 lg:px-8">
        <Breadcrumb items={[{ label: "Lainnya" }, { label: "Galeri" }]} />
      </div>

      <GalleryHero
        totalAlbums={galleryAlbums.length}
        totalPhotos={galleryPhotos.length}
        onExploreAlbums={() => setActiveTab("albums")}
        onViewAllPhotos={handleViewAllPhotos}
      />

      <section
        id="arsip"
        className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-20 lg:px-8"
      >
        <GalleryFilterBar
          activeTab={activeTab}
          categories={GALLERY_CATEGORIES}
          category={category}
          yearOptions={GALLERY_YEAR_OPTIONS}
          year={year}
          onTabChange={setActiveTab}
          onCategoryChange={setCategory}
          onYearChange={setYear}
        />

        {activeTab === "albums" && (
          <GalleryAlbumExplorer
            albums={filteredAlbums}
            onSelectCategory={openAlbumCategoryPhotos}
          />
        )}

        <GalleryPhotoMatrix
          activeTab={activeTab}
          category={category}
          photos={filteredPhotos}
          onSwitchToPhotosTab={() => setActiveTab("photos")}
          onSelectPhoto={(selected) => setLightboxPhotoId(selected.id)}
        />
      </section>

      <GalleryLightbox
        photo={activeLightboxPhoto}
        currentIndex={lightboxIndex}
        totalCount={filteredPhotos.length}
        onClose={closeLightbox}
        onPrev={showPrevPhoto}
        onNext={showNextPhoto}
      />
    </main>
  );
}
