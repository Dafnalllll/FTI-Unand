"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Search,
  GraduationCap,
  Building2,
  Sparkles,
  ArrowUpRight,
  Calendar,
  Users,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import FilterPills, { FilterTransition } from "@/components/ui/FilterPills";
import {
  BEASISWA_CATEGORIES,
  initialProgramItems,
  type BeasiswaCategory,
} from "@/data/program";
import { useLanguage } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const realQuotes = [
  {
    quote:
      "Pendidikan adalah senjata paling ampuh yang bisa kamu gunakan untuk mengubah dunia.",
    author: "Nelson Mandela",
    title: "Pemimpin & Tokoh Perdamaian Dunia",
  },
  {
    quote:
      "Teknologi hanyalah alat. Dalam hal membuat anak-anak bekerja sama dan memotivasi mereka, semangat belajar adalah segalanya.",
    author: "Bill Gates",
    title: "Filantropis & Tokoh Teknologi Global",
  },
  {
    quote:
      "Investasi dalam pengetahuan selalu membayar bunga terbaik dan membuka pintu kesempatan tanpa batas.",
    author: "Benjamin Franklin",
    title: "Ilmuwan & Negarawan",
  },
  {
    quote:
      "Kecerdasan ditambah karakter—itulah tujuan sejati dari pendidikan tinggi dan pembentukan talenta unggul.",
    author: "Martin Luther King Jr.",
    title: "Aktivis & Tokoh Hak Asasi Manusia",
  },
  {
    quote:
      "Di tangan generasi muda dan talenta digital FTI, masa depan peradaban teknologi Indonesia dibangun dengan inovasi dan integritas.",
    author: "Civitas Akademika",
    title: "FTI Universitas Andalas",
  },
];

const CATEGORY_STYLE: Record<
  BeasiswaCategory,
  { icon: typeof GraduationCap; accent: string; badgeColor: string }
> = {
  Pemerintah: {
    icon: GraduationCap,
    accent: "from-blue-500 to-indigo-600",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  "BUMN & Mitra": {
    icon: Building2,
    accent: "from-emerald-500 to-teal-600",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  "Yayasan & Alumni": {
    icon: Award,
    accent: "from-amber-500 to-orange-600",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
  },
  Prestasi: {
    icon: Sparkles,
    accent: "from-violet-500 to-purple-600",
    badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
  },
};

const scholarshipData = initialProgramItems
  .filter((item) => item.type === "beasiswa" && item.status === "Aktif")
  .map((item) => ({
    ...item,
    ...CATEGORY_STYLE[item.category as BeasiswaCategory],
  }));

const categories = ["Semua", ...BEASISWA_CATEGORIES];

export default function BeasiswaPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  // Auto-rotate quotes every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % realQuotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const filteredScholarships = useMemo(() => {
    return scholarshipData.filter((item) => {
      const matchesCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchesSearch =
        t(item.title).toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t(item.description).toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, t]);

  const activeQuote = realQuotes[currentQuoteIndex];

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent">
      {/* Background glow decorations */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_20%,rgba(16,185,129,0.08),transparent_45%),radial-gradient(ellipse_at_85%_80%,rgba(59,130,246,0.09),transparent_45%)]" />

      <section className="relative px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32 lg:px-10">
        <div className="mx-auto w-full max-w-6xl">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Breadcrumb
              items={[
                {
                  label: "Program",
                  href: "/program",
                },
                {
                  label: "Beasiswa",
                },
              ]}
            />
          </div>

          {/* High-End Kata Pengantar / Overview (Left / Right Split Layout) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="mt-8 overflow-hidden  sm:p-12"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Side: Editorial Introduction */}
              <div className="lg:col-span-7 space-y-5">
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl leading-[1.15]">
                  {t("Menjembatani Impian Talenta Digital Tanpa Batas Finansial")}
                </h2>
                <p className="text-base font-medium leading-relaxed text-slate-600">
                  {t("Fakultas Teknologi Informasi (FTI) Universitas Andalas memiliki komitmen kuat untuk memastikan bahwa setiap mahasiswa berbakat memiliki kesempatan yang setara dalam menempuh pendidikan tinggi berkualitas. Tantangan ekonomi tidak boleh memadamkan semangat belajar dan inovasi generasi muda penerus bangsa.")}
                </p>
                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <CheckCircle2
                      size={18}
                      className="text-emerald-600 shrink-0"
                    />
                    <span>{t("Dukungan Pemerintah & BUMN")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <CheckCircle2
                      size={18}
                      className="text-emerald-600 shrink-0"
                    />
                    <span>{t("Solidaritas Jaringan Alumni")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <CheckCircle2
                      size={18}
                      className="text-emerald-600 shrink-0"
                    />
                    <span>{t("Penghargaan Talenta Prestasi")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <CheckCircle2
                      size={18}
                      className="text-emerald-600 shrink-0"
                    />
                    <span>{t("Pendampingan Berkas Fakultas")}</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Auto-Rotating Real Quotes Card */}
              <div className="lg:col-span-5">
                <div className="relative min-h-65 flex flex-col justify-between overflow-hidden rounded-3xl  bg-transparent p-8 text-black ">
                  <div className="relative z-10 flex-1 flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentQuoteIndex}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        <p className="text-sm italic font-medium leading-relaxed text-slate-200">
                          &ldquo;{t(activeQuote.quote)}&rdquo;
                        </p>
                        <div className="mt-4 pt-4 border-t border-white/10">
                          <p className="text-xs font-bold text-white">
                            {activeQuote.author}
                          </p>
                          <p className="text-[11px] text-black">
                            {t(activeQuote.title)}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Search and Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
            className="mt-12 flex flex-col gap-5 rounded-3xl border border-slate-500/20 bg-white/80 p-6 backdrop-blur-xl shadow-lg lg:flex-row lg:items-center lg:justify-between"
          >
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-4 flex items-center text-slate-400">
                <Search size={20} />
              </span>
              <input
                type="text"
                placeholder={t("Cari beasiswa berdasarkan nama atau pemberi...")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-slate-300 bg-white/80 py-3.5 pl-12 pr-4 text-sm font-medium text-slate-800 placeholder-slate-400 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Category Filter Pills */}
            <FilterPills
              options={categories.map((cat) => ({
                value: cat,
                label: t(cat),
              }))}
              value={selectedCategory}
              onChange={setSelectedCategory}
              variant="pill"
              size="md"
              ariaLabel={t("Filter kategori beasiswa")}
              inactiveClassName="border-slate-300 bg-white/70 text-slate-700 hover:bg-slate-100"
              indicatorClassName="bg-slate-900 shadow-md"
            />
          </motion.div>

          {/* Scholarship Grid (Filtered Live Results) */}
          <div className="mt-10">
            <FilterTransition
              transitionKey={`${selectedCategory}-${searchQuery.trim()}`}
            >
              {filteredScholarships.length === 0 ? (
                <div className="py-20 text-center">
                  <p className="text-lg font-bold text-slate-700">
                    {t("Tidak ada beasiswa yang cocok dengan pencarianmu.")}
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory("Semua");
                      setSearchQuery("");
                    }}
                    className="mt-4 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
                  >
                    {t("Reset Filter")}
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredScholarships.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: index * 0.05,
                          ease: EASE,
                        }}
                        className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-500/20 bg-white/80 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/40 hover:shadow-2xl sm:p-8"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <div
                              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${item.accent} text-white shadow-md`}
                            >
                              <Icon size={26} strokeWidth={1.8} />
                            </div>
                            <span
                              className={`rounded-full border px-3 py-1 text-xs font-bold ${item.badgeColor}`}
                            >
                              {t(item.category)}
                            </span>
                          </div>

                          <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-900 transition-colors">
                            {t(item.title)}
                          </h3>
                          <p className="mt-1 text-xs font-bold uppercase tracking-wider text-blue-800">
                            {item.provider}
                          </p>

                          <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">
                            {t(item.description)}
                          </p>
                        </div>

                        <div className="mt-8 space-y-3 pt-5 border-t border-slate-100">
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <ShieldCheck
                              size={16}
                              className="text-emerald-600 shrink-0"
                            />
                            <span>{t(item.coverage)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <Users
                              size={16}
                              className="text-blue-600 shrink-0"
                            />
                            <span>{t(item.target)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <Calendar
                              size={16}
                              className="text-amber-600 shrink-0"
                            />
                            <span>{t("Deadline")}: {t(item.deadline)}</span>
                          </div>

                          <div className="pt-3 flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500">
                              {t(item.quota)}
                            </span>
                            <Link
                              href="/layanan/kemahasiswaan"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 transition hover:text-blue-700 group-hover:underline"
                            >
                              {t("Daftar / Info")} <ArrowUpRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </FilterTransition>
          </div>

          {/* Call to Action Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mt-24 overflow-hidden rounded-3xl border border-slate-500/20 bg-linear-to-r from-slate-900 via-blue-950 to-indigo-950 p-8 text-white sm:p-12 shadow-2xl"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-block rounded-full bg-blue-500/20 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-blue-300">
                  {t("Layanan Kemahasiswaan")}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {t("Butuh Pendampingan Pengajuan Berkas Beasiswa?")}
                </h3>
                <p className="mt-2 text-sm text-slate-300 sm:text-base">
                  {t("Tim kemahasiswaan FTI Unand siap membantu mahasiswa dalam proses verifikasi dokumen, surat rekomendasi dekan, hingga konsultasi syarat kelayakan beasiswa.")}
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  href="/layanan/kemahasiswaan"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-slate-900 transition hover:bg-slate-100 shadow-lg"
                >
                  {t("Layanan Kemahasiswaan")}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
