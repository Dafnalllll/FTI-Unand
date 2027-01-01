"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  Bookmark,
  Download,
  FileText,
  GraduationCap,
  Grid2X2,
  Landmark,
  Layers3,
  Users,
} from "lucide-react";
import FilterPills, { FilterTransition } from "@/components/ui/FilterPills";
import SectionTitle from "@/components/ui/SectionTitle";
import Select from "@/components/ui/Select";
import { initialDownloadDocuments as documents } from "@/data/download";

const categories = [
  { name: "Semua Dokumen", icon: Layers3, count: 40 },
  { name: "Akademik", icon: GraduationCap, count: 16 },
  { name: "Kemahasiswaan", icon: Users, count: 10 },
  { name: "Administrasi", icon: Landmark, count: 8 },
  { name: "Lainnya", icon: Grid2X2, count: 6 },
] as const;

const SORT_OPTIONS = [
  { value: "Terbaru", label: "Terbaru" },
  { value: "Terpopuler", label: "Terpopuler" },
  { value: "A-Z", label: "A-Z" },
] as const;

type SortOption = (typeof SORT_OPTIONS)[number]["value"];

function DocumentPaper({
  title,
  variant = 0,
  compact = false,
}: {
  title: string;
  variant?: number;
  compact?: boolean;
}) {
  return (
    <div
      className={[
        "relative mx-auto overflow-hidden bg-[#fbfbf8]",
        compact ? "h-[210px] w-[148px] rounded-[2px]" : "h-[215px] w-[152px]",
        "shadow-[0_16px_28px_rgba(15,23,42,0.18)]",
      ].join(" ")}
    >
      <div className="absolute left-[11%] right-[11%] top-[8%] flex items-center gap-2 border-b border-slate-200 pb-2">
        <div className="relative h-7 w-7 shrink-0">
          <Image src="/icons/Logo FTI.webp" alt="" fill sizes="28px" className="object-contain" />
        </div>
        <div>
          <div className="h-[3px] w-20 rounded-full bg-slate-800" />
          <div className="mt-1 h-[2px] w-24 rounded-full bg-slate-400" />
        </div>
      </div>

      <div className="absolute left-[11%] right-[11%] top-[29%]">
        <p className="text-center text-[8px] font-black uppercase leading-[1.25] text-slate-900">
          {title}
        </p>
      </div>

      <div className="absolute left-[11%] right-[11%] top-[43%] space-y-2">
        {[92, 100, 86, 96, 72, 82, 58].map((width, index) => (
          <div
            key={index}
            className="h-[2px] rounded-full bg-slate-300"
            style={{ width: `${width}%`, transform: variant % 2 ? `translateX(${index % 2}px)` : undefined }}
          />
        ))}
      </div>

      {variant !== 2 && (
        <div className="absolute bottom-[8%] right-[10%] h-7 w-14">
          <div className="absolute bottom-1 right-0 h-[18px] w-[18px] rounded-full border border-blue-400/60" />
          <div className="absolute bottom-0 left-0 h-[2px] w-full -rotate-6 rounded-full bg-slate-400" />
        </div>
      )}
    </div>
  );
}

export default function DownloadPage() {
  const [activeCategory, setActiveCategory] = useState("Semua Dokumen");
  const [sortBy, setSortBy] = useState<SortOption>("Terbaru");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredDocuments = useMemo(() => {
    const items = documents.filter((item) => {
      const categoryMatch = activeCategory === "Semua Dokumen" || item.category === activeCategory;
      const searchMatch =
        query.trim() === "" ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());
      return categoryMatch && searchMatch;
    });

    if (sortBy === "Terpopuler") return [...items].sort((a, b) => b.popularity - a.popularity);
    if (sortBy === "A-Z") return [...items].sort((a, b) => a.title.localeCompare(b.title));
    return items;
  }, [activeCategory, query, sortBy]);

  return (
    <main className="text-slate-950">
      <section id="jelajahi-dokumen" className="px-5 pt-32 pb-12 md:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="relative">
            <SectionTitle
              badge="Layanan"
              title="Jelajahi Dokumen"
              subtitle="Temukan surat, formulir, dan dokumen resmi Fakultas Teknologi Informasi Universitas Andalas."
            />           
          </div>

          <div className="mb-7 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <FilterPills
              options={categories.map(({ name, icon, count }) => ({
                value: name,
                label: name,
                icon,
                count,
              }))}
              value={activeCategory}
              onChange={setActiveCategory}
              variant="pill"
              size="md"
              ariaLabel="Filter kategori dokumen"
            />

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="text-xs font-bold text-slate-600">Urutkan:</span>
              <Select
                value={sortBy}
                onChange={setSortBy}
                options={SORT_OPTIONS}
                ariaLabel="Urutkan dokumen"
                align="right"
                className="min-w-[160px]"
              />
            </div>
          </div>

          <FilterTransition transitionKey={`${activeCategory}-${sortBy}-${query.trim()}`}>
            {filteredDocuments.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredDocuments.map((item) => (
                  <article
                    key={item.id}
                    className="group overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(15,23,42,0.12)]"
                  >
                    <div className="relative flex h-[230px] items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#f1f2ed,#dfe5e2)]">
                      <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:24px_24px]" />
                      <span className="absolute left-3 top-3 z-20 inline-flex h-7 items-center gap-1.5 rounded-full bg-white px-3 text-[10px] font-bold text-slate-700 shadow-sm">
                        <FileText className="h-3 w-3 text-blue-700" />
                        {item.category}
                      </span>
                      <button
                        type="button"
                        aria-label={`Simpan ${item.title}`}
                        className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-900 shadow-sm transition hover:text-blue-700"
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                      <div className="relative z-10 -rotate-[7deg] transition duration-500 group-hover:scale-[1.04] group-hover:-rotate-[3deg]">
                        <DocumentPaper title={item.title.toUpperCase()} compact />
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-3">
                      <h3 className="min-h-12 text-[15px] font-black leading-[1.35] text-slate-950">{item.title}</h3>
                      <p className="mt-1 min-h-10 text-[11px] leading-relaxed text-slate-500">{item.description}</p>
                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                        <span className="inline-flex items-center gap-2 text-[11px] font-bold text-slate-600">
                          <FileText className="h-4 w-4 text-red-600" />
                          PDF · {item.size}
                        </span>
                        <a
                          href="#"
                          aria-label={`Unduh ${item.title}`}
                          className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-slate-950 text-white transition hover:bg-gray-700"
                        >
                          <Download className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-sm text-slate-500">
                Dokumen tidak ditemukan.
              </div>
            )}
          </FilterTransition>
        </div>
      </section>
    </main>
  );
}