// data/ppid.ts

export interface PPIDInfo {
  title: string;
  description: string;
}

export const ppidProfile = {
  name: "PPID Fakultas Teknologi Informasi Universitas Andalas",
  shortName: "PPID FTI Unand",
  lawBasis: [
    "Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik (KIP)",
    "Peraturan Menteri Riset, Teknologi, dan Pendidikan Tinggi Nomor 75 Tahun 2016 tentang Layanan Informasi Publik di Lingkungan Kemenristekdikti",
    "Peraturan Rektor Universitas Andalas tentang Layanan Informasi Publik di Lingkungan Universitas Andalas",
  ],
  vision: "Mewujudkan pelayanan informasi publik yang transparan, akuntabel, cepat, dan profesional di lingkungan Fakultas Teknologi Informasi Universitas Andalas.",
  mission: [
    "Menyediakan dan memberikan pelayanan informasi publik yang akurat dan benar.",
    "Membangun dan mengembangkan sistem penyediaan dan layanan informasi secara cepat, mudah, dan wajar.",
    "Meningkatkan profesionalisme sumber daya manusia dalam pengelolaan layanan informasi publik.",
    "Melaksanakan pendokumentasian dan pengamanan informasi secara optimal.",
  ],
};

export const ppidTugasDanFungsi = {
  tugas: "Bertanggung jawab di bidang penyimpanan, pendokumentasian, penyediaan, dan pelayanan informasi publik di lingkungan Fakultas Teknologi Informasi Universitas Andalas.",
  fungsi: [
    "Pengelolaan, pendokumentasian, dan penyimpanan informasi publik.",
    "Seleksi dan pengujian informasi publik yang dapat diakses oleh masyarakat.",
    "Pelayanan informasi publik yang cepat, tepat, dan biaya ringan.",
    "Penyusunan laporan pelaksanaan kebijakan layanan informasi publik secara berkala.",
  ],
};

export const ppidProsedur = [
  {
    step: "01",
    title: "Pengajuan Permohonan",
    description: "Pemohon mengajukan permohonan informasi secara tertulis atau online melalui formulir layanan informasi publik FTI Unand dengan melampirkan identitas yang sah.",
  },
  {
    step: "02",
    title: "Pendaftaran & Verifikasi",
    description: "Petugas PPID mencatat permohonan dalam register permohonan dan melakukan verifikasi kelengkapan persyaratan pemohon.",
  },
  {
    step: "03",
    title: "Proses Permintaan",
    description: "PPID berkoordinasi dengan unit/bagian terkait di FTI Unand untuk memproses dan menyiapkan dokumen informasi yang dimohonkan.",
  },
    {
    step: "04",
    title: "Penyampaian Informasi",
    description: "PPID memberikan pemberitahuan tertulis mengenai dikabulkan atau tidaknya permohonan informasi beserta salinan dokumen yang diminta (jika disetujui) sesuai jangka waktu yang berlaku.",
  },
];

export const jenisInformasiPublik = [
  {
    title: "Informasi Berkala",
    description: "Informasi yang wajib disediakan dan diumumkan secara berkala sekurang-kurangnya 6 bulan sekali (profil fakultas, laporan keuangan, rencana strategis, data akreditasi prodi).",
    icon: "Clock",
  },
  {
    title: "Informasi Serta-Merta",
    description: "Informasi yang dapat mengancam hajat hidup orang banyak dan ketertiban umum (pengumuman penting darurat, kebijakan kesehatan/keselamatan kampus).",
    icon: "AlertTriangle",
  },
  {
    title: "Informasi Setiap Saat",
    description: "Informasi yang wajib disediakan setiap saat dan dapat diakses oleh pemohon (peraturan akademik, SOP layanan, daftar penelitian dan pengabdian masyarakat).",
    icon: "FileText",
  },
];

export const ppidKontak = {
  alamat: "Gedung Dekanat Fakultas Teknologi Informasi, Kampus Unand Limau Manis, Padang, Sumatera Barat",
  email: "ppid@fti.unand.ac.id",
  telepon: "(0751) 71301",
  jamKerja: "Senin - Jumat: 08.00 - 16.00 WIB",
};
