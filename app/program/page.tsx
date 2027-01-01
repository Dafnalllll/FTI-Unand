"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Briefcase,
  BookOpen,
  Globe,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { useLanguage } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const programsList = [
  {
    title: "Program Sarjana (S1)",
    description:
      "Tiga program studi unggulan: Teknik Komputer, Sistem Informasi, dan Informatika yang dirancang untuk menjawab kebutuhan industri teknologi masa kini.",
    icon: GraduationCap,
    badge: "Akademik Utama",
    href: "/prodi",
    accent: "from-blue-500 to-indigo-600",
    features: ["Teknik Komputer", "Sistem Informasi", "Informatika"],
  },
  {
    title: "Beasiswa & Bantuan Biaya",
    description:
      "Berbagai peluang beasiswa dari pemerintah (KIP-Kuliah), yayasan, alumni, dan perusahaan mitra untuk mendukung kelancaran studi mahasiswa FTI.",
    icon: Award,
    badge: "Finansial",
    href: "/program/beasiswa",
    accent: "from-emerald-500 to-teal-600",
    features: [
      "KIP-Kuliah / Bidikmisi",
      "Beasiswa Mitra Industri",
      "Beasiswa Alumni",
    ],
  },
  {
    title: "Magang & MBKM",
    description:
      "Program Merdeka Belajar Kampus Merdeka, magang bersertifikat industri, studi independen, dan proyek kemanusiaan di berbagai perusahaan terkemuka.",
    icon: Briefcase,
    badge: "Karier & Industri",
    href: "/program/magang",
    accent: "from-amber-500 to-orange-600",
    features: ["Magang Industri", "Studi Independen", "Kampus Mengajar"],
  },
  {
    title: "Sertifikasi & Kompetensi",
    description:
      "Pelatihan dan fasilitas uji kompetensi berstandar industri internasional untuk membekali mahasiswa dengan sertifikat keahlian profesional.",
    icon: Sparkles,
    badge: "Profesional",
    href: "/belajar-di-fti/apa-yang-dipelajari",
    accent: "from-violet-500 to-purple-600",
    features: ["Sertifikasi Internasional", "Pelatihan IT", "Bootcamp Skill"],
  },
  {
    title: "Pertukaran Pelajar (Exchange)",
    description:
      "Peluang mobilitas akademik internasional maupun nasional untuk memperluas wawasan global dan pengalaman lintas budaya.",
    icon: Globe,
    badge: "Global",
    href: "/belajar-di-fti/magang-dan-pertukaran",
    accent: "from-cyan-500 to-blue-600",

    features: [
      "IISMA / Pertukaran Global",
      "Credit Transfer",
      "Kolaborasi Riset",
    ],
  },
  {
    title: "Inovasi & Karya Mahasiswa",
    description:
      "Wadah pengembangan startup, Program Kreativitas Mahasiswa (PKM), inkubasi bisnis teknologi, dan riset kolaborasi dosen-mahasiswa.",
    icon: BookOpen,
    badge: "Riset & Inovasi",
    href: "/belajar-di-fti/karya-mahasiswa",
    accent: "from-rose-500 to-pink-600",
    features: ["Inkubator Startup", "PKM & Kompetisi IT", "Pameran Karya"],
  },
];

export default function ProgramPage() {
  const { t } = useLanguage();

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(59,130,246,0.08),transparent_40%),radial-gradient(ellipse_at_10%_90%,rgba(99,102,241,0.08),transparent_35%)]" />

      <section className="relative px-5 pb-20 pt-24 sm:px-8 sm:pb-32 sm:pt-32 lg:px-10">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <SectionTitle
              badge="Program FTI"
              title="Program & Layanan Pendidikan"
              subtitle="Fakultas Teknologi Informasi Universitas Andalas menyediakan beragam program akademik, pendanaan, magang, dan pengembangan kompetensi untuk mengantarkan mahasiswa menuju kesuksesan karier digital."
            />
          </motion.div>

          {/* Programs Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programsList.map((prog, index) => {
              const Icon = prog.icon;
              return (
                <motion.div
                  key={prog.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
                >
                  <Link
                    href={prog.href}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-500/20 bg-white/60 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-slate-500/40 hover:shadow-xl sm:p-8"
                  >
                    <div
                      className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-125`}
                    />

                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${prog.accent} text-white shadow-md`}
                        >
                          <Icon size={26} strokeWidth={1.8} />
                        </div>
                        <span className="rounded-full border border-slate-300/60 bg-slate-100/80 px-3 py-1 text-xs font-semibold text-slate-700">
                          {t(prog.badge)}
                        </span>
                      </div>

                      <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-900 transition-colors">
                        {t(prog.title)}
                      </h3>

                      <p className="mt-3 text-base font-medium leading-7 text-slate-600">
                        {t(prog.description)}
                      </p>
                    </div>

                    <div className="mt-8">
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                        {prog.features.map((feat) => (
                          <span
                            key={feat}
                            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                          >
                            {t(feat)}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center justify-between text-sm font-bold text-slate-900">
                        <span>{t("Pelajari program")}</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Call to Action Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mt-20 overflow-hidden  p-8 text-white sm:p-12 "
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-block py-1 text-xs font-extrabold uppercase tracking-widest text-gray-700">
                  {t("Siap Bergabung?")}
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t("Wujudkan Masa Depan Digitalmu Bersama FTI Unand")}
                </h2>
                <p className="mt-3 text-base text-gray-700 sm:text-lg">
                  {t(
                    "Temukan informasi pendaftaran mahasiswa baru, panduan belajar, serta fasilitas pendukung lainnya.",
                  )}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 lg:col-span-4 lg:justify-end">
                <Link
                  href="/prodi"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-slate-100 shadow-lg"
                >
                  {t("Pilih Program Studi")}
                  <ArrowUpRight size={16} />
                </Link>
                <Link
                  href="/belajar-di-fti"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  {t("Belajar di FTI")}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
