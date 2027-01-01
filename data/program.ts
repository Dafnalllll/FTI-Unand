export type ProgramType = "beasiswa" | "magang";

export type BeasiswaCategory =
  | "Pemerintah"
  | "BUMN & Mitra"
  | "Yayasan & Alumni"
  | "Prestasi";

export type MagangCategory =
  | "Nasional (MBKM)"
  | "Industri"
  | "Pengabdian"
  | "Riset";

export type ProgramCategory = BeasiswaCategory | MagangCategory;
export type ProgramStatus = "Aktif" | "Draft";

export interface ProgramItem {
  id: string;
  type: ProgramType;
  title: string;
  category: ProgramCategory;
  provider: string;
  description: string;
  coverage: string;
  target: string;
  deadline: string;
  quota: string;
  status: ProgramStatus;
  updatedAt: string;
}

export const BEASISWA_CATEGORIES: readonly BeasiswaCategory[] = [
  "Pemerintah",
  "BUMN & Mitra",
  "Yayasan & Alumni",
  "Prestasi",
] as const;

export const MAGANG_CATEGORIES: readonly MagangCategory[] = [
  "Nasional (MBKM)",
  "Industri",
  "Pengabdian",
  "Riset",
] as const;

export const initialProgramItems: ProgramItem[] = [
  // Beasiswa
  {
    id: "kip",
    type: "beasiswa",
    title: "KIP-Kuliah (Kartu Indonesia Pintar)",
    category: "Pemerintah",
    provider: "Kemendikbudristek RI",
    description:
      "Bantuan biaya pendidikan penuh (UKT) serta subsidi biaya hidup bulanan yang sangat membantu mahasiswa berprestasi dari keluarga kurang mampu secara ekonomi.",
    coverage: "100% UKT + Biaya Hidup Rp 1.400.000 / bulan",
    target: "Mahasiswa Baru (SNBP / SNBT / Mandiri)",
    deadline: "31 Juli setiap tahun",
    quota: "Kuota Terbatas (Sesuai alokasi pusat)",
    status: "Aktif",
    updatedAt: "2026-12-20",
  },
  {
    id: "bi",
    type: "beasiswa",
    title: "Beasiswa Generasi Baru Indonesia (GenBI)",
    category: "BUMN & Mitra",
    provider: "Bank Indonesia",
    description:
      "Program beasiswa unggulan yang memberikan dukungan dana pendidikan sekaligus wadah kepemimpinan nasional melalui komunitas GenBI FTI Unand.",
    coverage: "Dana Bantuan Tunai + Pelatihan Kepemimpinan Eksklusif",
    target: "Mahasiswa Aktif Semester 3 - 6",
    deadline: "Februari setiap tahun",
    quota: "50 Mahasiswa Terpilih",
    status: "Aktif",
    updatedAt: "2026-12-18",
  },
  {
    id: "alumni",
    type: "beasiswa",
    title: "Beasiswa Peduli Alumni FTI",
    category: "Yayasan & Alumni",
    provider: "Ikatan Alumni FTI Unand",
    description:
      "Inisiatif solidaritas dari jaringan alumni FTI yang sukses di industri teknologi untuk membantu meringankan beban finansial mahasiswa aktif.",
    coverage: "Subsidi Pembayaran UKT Semester berjalan",
    target: "Mahasiswa Aktif Semua Angkatan",
    deadline: "Setiap awal semester (Ganjil/Genap)",
    quota: "Fleksibel / Sesuai Donasi",
    status: "Aktif",
    updatedAt: "2026-12-15",
  },
  {
    id: "prestasi",
    type: "beasiswa",
    title: "Beasiswa Prestasi Talenta Digital",
    category: "Prestasi",
    provider: "Universitas Andalas & Fakultas",
    description:
      "Penghargaan khusus bagi mahasiswa FTI yang mengharumkan nama almamater melalui juara kompetisi pemrograman, hackathon, atau publikasi ilmiah.",
    coverage: "Insentif Prestasi Tunai + Pengurangan UKT",
    target: "Peraih Medali / Juara Lomba Nasional & Internasional",
    deadline: "Pengajuan Fleksibel Sepanjang Tahun",
    quota: "Tanpa Batas Kuota (Berdasarkan Prestasi)",
    status: "Aktif",
    updatedAt: "2026-12-12",
  },
  {
    id: "bumn",
    type: "beasiswa",
    title: "Beasiswa Bakti BCA / Baznas",
    category: "BUMN & Mitra",
    provider: "Mitra Korporasi & Lembaga Filantropi",
    description:
      "Beasiswa kolaborasi dengan korporasi swasta dan lembaga sosial untuk mendukung pengembangan talenta IT masa depan Indonesia.",
    coverage: "Bantuan Biaya Kuliah + Mentorship Industri",
    target: "Mahasiswa Semester 2 - 5",
    deadline: "April setiap tahun",
    quota: "20-30 Mahasiswa",
    status: "Aktif",
    updatedAt: "2026-12-10",
  },

  // Magang
  {
    id: "msib",
    type: "magang",
    title: "Magang & Studi Independen Bersertifikat (MSIB)",
    category: "Nasional (MBKM)",
    provider: "Kemendikbudristek RI",
    description:
      "Program flagship nasional yang memberikan kesempatan bagi mahasiswa FTI untuk magang langsung di perusahaan teknologi unicorn, decacorn, dan BUMN selama 1-2 semester.",
    coverage: "Konversi hingga 20 SKS + Bantuan Biaya Hidup Saku",
    target: "Mahasiswa Semester 5 dan 7",
    deadline: "Periode Semester Genap / Ganjil",
    quota: "Ratusan Posisi Tersedia",
    status: "Aktif",
    updatedAt: "2026-12-22",
  },
  {
    id: "mandiri",
    type: "magang",
    title: "Magang Industri Mandiri & Korporasi",
    category: "Industri",
    provider: "Mitra Korporasi (Telkom, Bank Mandiri, GoTo, dll.)",
    description:
      "Penempatan magang langsung melalui kerja sama fakultas dengan berbagai perusahaan telekomunikasi, perbankan, dan software house ternama.",
    coverage: "Pengalaman Kerja Nyata + Potensi Rekrutmen",
    target: "Mahasiswa Aktif Semester 5 - 7",
    deadline: "Pengajuan Fleksibel",
    quota: "Sesuai Kebutuhan Industri",
    status: "Aktif",
    updatedAt: "2026-12-19",
  },
  {
    id: "kampus-mengajar",
    type: "magang",
    title: "Kampus Mengajar & Proyek Sosial IT",
    category: "Pengabdian",
    provider: "Kemendikbudristek RI",
    description:
      "Program pengabdian masyarakat di mana mahasiswa FTI mendampingi digitalisasi sekolah dan literasi teknologi informasi di berbagai daerah.",
    coverage: "Konversi SKS + Bantuan Hidup + Sertifikat Nasional",
    target: "Mahasiswa Aktif Semua Program Studi",
    deadline: "Sesuai Batch Pendaftaran Nasional",
    quota: "Kuota Nasional MBKM",
    status: "Aktif",
    updatedAt: "2026-12-16",
  },
  {
    id: "riset",
    type: "magang",
    title: "Riset Kolaborasi & Proyek Independen",
    category: "Riset",
    provider: "Laboratorium & Dosen FTI Unand",
    description:
      "Keterlibatan mahasiswa dalam proyek riset kecerdasan buatan, keamanan siber, rekayasa perangkat lunak, dan pengembangan sistem berbasis industri.",
    coverage: "Publikasi Ilmiah + Insentif Riset",
    target: "Mahasiswa Peminat Riset & Akademisi",
    deadline: "Sepanjang Tahun Akademik",
    quota: "Berdasarkan Topik Lab",
    status: "Aktif",
    updatedAt: "2026-12-14",
  },
];
