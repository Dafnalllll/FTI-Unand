import type { GalleryAlbum, GalleryPhoto } from "@/components/card/galeri";

export const GALLERY_CATEGORIES = [
  "Semua",
  "Akademik",
  "Kemahasiswaan",
  "Seminar",
  "Kompetisi",
  "Workshop",
  "Kegiatan Fakultas",
];

export const GALLERY_YEAR_OPTIONS = ["Semua Tahun", "2026", "2025", "2024"];

export const galleryAlbums: GalleryAlbum[] = [
  {
    id: 1,
    category: "Seminar",
    date: "12 Nov 2026",
    year: "2026",
    title: "Seminar Teknologi dan Inovasi FTI UNAND",
    image: "/images/belajar/apa-yang-dipelajari/mahasiswa.webp",
    photoCount: 48,
  },
  {
    id: 2,
    category: "Kemahasiswaan",
    date: "01 Sep 2026",
    year: "2026",
    title: "PKKMB FTI UNAND 2026",
    image: "/images/BG FTI (1).webp",
    photoCount: 76,
  },
  {
    id: 3,
    category: "Kompetisi",
    date: "20 Okt 2026",
    year: "2026",
    title: "Tim FTI UNAND Raih Prestasi di Ajang Nasional",
    image: "/images/belajar/karya.webp",
    photoCount: 32,
  },
  {
    id: 4,
    category: "Workshop",
    date: "18 Okt 2026",
    year: "2026",
    title: "Workshop Pengembangan Aplikasi Web",
    image: "/images/belajar/pertukaran.webp",
    photoCount: 40,
  },
  {
    id: 5,
    category: "Kegiatan Fakultas",
    date: "25 Sep 2026",
    year: "2026",
    title: "Silaturahmi Sivitas Akademika FTI UNAND",
    image: "/images/BG FTI 2.webp",
    photoCount: 58,
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    category: "Seminar",
    year: "2026",
    title: "Diskusi mahasiswa di lingkungan kampus",
    image: "/images/belajar/apa-yang-dipelajari/mahasiswa.webp",
  },
  {
    id: 2,
    category: "Kemahasiswaan",
    year: "2026",
    title: "Kebersamaan sivitas akademika",
    image: "/images/BG FTI (1).webp",
  },
  {
    id: 3,
    category: "Akademik",
    year: "2026",
    title: "Kolaborasi dan diskusi mahasiswa",
    image: "/images/belajar/apa-yang-dipelajari/kolaborasi.webp",
  },
  {
    id: 4,
    category: "Workshop",
    year: "2026",
    title: "Aktivitas belajar dan praktik",
    image: "/images/belajar/pertukaran.webp",
  },
  {
    id: 5,
    category: "Kegiatan Fakultas",
    year: "2026",
    title: "Suasana kampus FTI UNAND",
    image: "/images/BG FTI 2.webp",
  },
  {
    id: 6,
    category: "Kompetisi",
    year: "2026",
    title: "Mahasiswa berbagi gagasan",
    image: "/images/belajar/karya.webp",
  },
  {
    id: 7,
    category: "Akademik",
    year: "2026",
    title: "Kegiatan akademik mahasiswa",
    image: "/images/belajar/pelajar.webp",
  },
  {
    id: 8,
    category: "Kemahasiswaan",
    year: "2026",
    title: "Potret kebersamaan mahasiswa",
    image: "/images/belajar/biaya.webp",
  },
  {
    id: 9,
    category: "Seminar",
    year: "2026",
    title: "Presentasi karya mahasiswa",
    image: "/images/belajar/karya-mahasiswa/pkm1.webp",
  },
  {
    id: 10,
    category: "Kegiatan Fakultas",
    year: "2026",
    title: "Gedung Fakultas Teknologi Informasi",
    image: "/images/BG FTI.webp",
  },
];

export const gallerySpotlightSlides = [
  {
    id: "01",
    category: "Kegiatan Fakultas",
    title: "Gedung Fakultas Teknologi Informasi",
    image: "/images/BG FTI.webp",
  },
  {
    id: "02",
    category: "Seminar",
    title: "Diskusi mahasiswa di lingkungan kampus",
    image: "/images/belajar/apa-yang-dipelajari/mahasiswa.webp",
  },
  {
    id: "03",
    category: "Kemahasiswaan",
    title: "Kebersamaan sivitas akademika",
    image: "/images/BG FTI (1).webp",
  },
];

export const GALLERY_PHOTO_TILE_SIZES = [
  "col-span-2 row-span-2",
  "",
  "",
  "col-span-2",
  "",
  "",
  "",
  "row-span-2",
  "",
  "",
];
