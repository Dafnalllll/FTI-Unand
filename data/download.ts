export type DownloadCategory =
  | "Akademik"
  | "Kemahasiswaan"
  | "Administrasi"
  | "Lainnya";

export type DocumentStatus = "Aktif" | "Draft";

export interface DownloadDocument {
  id: number;
  title: string;
  description: string;
  category: DownloadCategory;
  size: string;
  fileName: string;
  fileUrl: string;
  updatedAt: string;
  status: DocumentStatus;
  popularity: number;
}

export const DOWNLOAD_CATEGORIES: readonly DownloadCategory[] = [
  "Akademik",
  "Kemahasiswaan",
  "Administrasi",
  "Lainnya",
] as const;

export const initialDownloadDocuments: DownloadDocument[] = [
  {
    id: 1,
    title: "Surat Keterangan Aktif Kuliah",
    description:
      "Surat resmi untuk menyatakan status mahasiswa aktif FTI UNAND.",
    category: "Akademik",
    size: "245 KB",
    fileName: "surat-keterangan-aktif-kuliah.pdf",
    fileUrl: "#",
    updatedAt: "2026-12-20",
    status: "Aktif",
    popularity: 98,
  },
  {
    id: 2,
    title: "Formulir Pengajuan Beasiswa",
    description:
      "Formulir resmi untuk pengajuan program beasiswa mahasiswa.",
    category: "Kemahasiswaan",
    size: "310 KB",
    fileName: "formulir-pengajuan-beasiswa.pdf",
    fileUrl: "#",
    updatedAt: "2026-12-18",
    status: "Aktif",
    popularity: 91,
  },
  {
    id: 3,
    title: "Surat Permohonan Dispensasi",
    description:
      "Surat pengajuan dispensasi kegiatan akademik di FTI UNAND.",
    category: "Administrasi",
    size: "198 KB",
    fileName: "surat-permohonan-dispensasi.pdf",
    fileUrl: "#",
    updatedAt: "2026-12-15",
    status: "Aktif",
    popularity: 84,
  },
  {
    id: 4,
    title: "Formulir Pengajuan SKPI",
    description:
      "Formulir pengajuan Surat Keterangan Pendamping Ijazah (SKPI).",
    category: "Akademik",
    size: "267 KB",
    fileName: "formulir-pengajuan-skpi.pdf",
    fileUrl: "#",
    updatedAt: "2026-12-12",
    status: "Aktif",
    popularity: 89,
  },
];
