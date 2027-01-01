export type Category =
  | "Akademik"
  | "Fakultas"
  | "Organisasi Mahasiswa"
  | "Seminar / Workshop"
  | "Kompetisi";

export type CalendarEvent = {
  day: number;
  title: string;
  category: Category;
  image: string;
  imageAlt: string;
};

export const categories: { label: Category; color: string }[] = [
  { label: "Akademik", color: "#111111" },
  { label: "Fakultas", color: "#9B9B9B" },
  { label: "Organisasi Mahasiswa", color: "#E5242A" },
  { label: "Seminar / Workshop", color: "#FFFFFF" },
  { label: "Kompetisi", color: "#D9D9D9" },
];

export const events: CalendarEvent[] = [
  {
    day: 2,
    title: "Pembekalan Magang MBKM",
    category: "Akademik",
    image: "/images/belajar/pertukaran.webp",
    imageAlt: "Suasana kegiatan mahasiswa di lingkungan kampus",
  },
  {
    day: 3,
    title: "Workshop Artificial Intelligence",
    category: "Seminar / Workshop",
    image: "/images/belajar/apa-yang-dipelajari/mahasiswa.webp",
    imageAlt: "Mahasiswa mengikuti kegiatan teknologi",
  },
  {
    day: 6,
    title: "Seminar Teknologi Informasi",
    category: "Akademik",
    image: "/images/belajar/apa-yang-dipelajari/kolaborasi.webp",
    imageAlt: "Diskusi akademik dan kolaborasi mahasiswa",
  },
  {
    day: 7,
    title: "Rapat Koordinasi BEM FTI",
    category: "Organisasi Mahasiswa",
    image: "/images/belajar/karya-mahasiswa/pkm1.webp",
    imageAlt: "Mahasiswa bekerja bersama dalam sebuah kegiatan",
  },
  {
    day: 10,
    title: "Deadline Pengumpulan Proposal",
    category: "Akademik",
    image: "/images/belajar/biaya.webp",
    imageAlt: "Dokumen dan materi akademik",
  },
  {
    day: 11,
    title: "Kuliah Tamu Industri",
    category: "Fakultas",
    image: "/images/belajar/pelajar.webp",
    imageAlt: "Kegiatan belajar di kampus",
  },
];

export const upcomingEvents = [
  {
    day: "28",
    month: "Des",
    title: "Seminar Teknologi Informasi 2026",
    color: "#111111",
  },
  {
    day: "30",
    month: "Des",
    title: "Workshop Artificial Intelligence",
    color: "#9B9B9B",
  },
  {
    day: "03",
    month: "Jan",
    title: "Pembekalan Magang MBKM",
    color: "#111111",
  },
  {
    day: "10",
    month: "Jan",
    title: "Rapat Koordinasi BEM FTI",
    color: "#E5242A",
  },
];

export const eventsByMonth: Record<string, CalendarEvent[]> = {
  "2026-12": events,
  "2027-01": [
    {
      day: 3,
      title: "Pembekalan Magang MBKM",
      category: "Akademik",
      image: "/images/belajar/pertukaran.webp",
      imageAlt: "Suasana kegiatan mahasiswa di lingkungan kampus",
    },
    {
      day: 10,
      title: "Rapat Koordinasi BEM FTI",
      category: "Organisasi Mahasiswa",
      image: "/images/belajar/karya-mahasiswa/pkm1.webp",
      imageAlt: "Mahasiswa bekerja bersama dalam sebuah kegiatan",
    },
  ],
};

export const noEvents: CalendarEvent[] = [];

export function getMonthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}
