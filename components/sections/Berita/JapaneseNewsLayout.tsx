"use client";

import Image from "next/image";
import { useMemo } from "react";
import { ArrowRight, Search } from "lucide-react";
import { NewsCard, type NewsArticle } from "@/components/card/berita";
import FilterPills, { FilterTransition } from "@/components/ui/FilterPills";
import Pagination from "@/components/ui/Pagination";
import { useLanguage } from "@/lib/i18n";

interface JapaneseNewsLayoutProps {
  featuredArticle: NewsArticle;
  allArticles: NewsArticle[];
  categories: string[];
  category: string;
  searchQuery: string;
  pageArticles: NewsArticle[];
  currentPage: number;
  pageCount: number;
  onCategoryChange: (category: string) => void;
  onSearchChange: (query: string) => void;
  onPageChange: (page: number) => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export default function JapaneseNewsLayout({
  featuredArticle,
  allArticles,
  categories,
  category,
  searchQuery,
  pageArticles,
  currentPage,
  pageCount,
  onCategoryChange,
  onSearchChange,
  onPageChange,
  onSelectArticle,
}: JapaneseNewsLayoutProps) {
  const { locale, t } = useLanguage();

  const pickupList = useMemo(() => allArticles.slice(0, 4), [allArticles]);
  const categoryCounts = useMemo(
    () =>
      categories.reduce<Record<string, number>>((acc, item) => {
        acc[item] =
          item === "Semua"
            ? allArticles.length
            : allArticles.filter((article) => article.category === item).length;
        return acc;
      }, {}),
    [allArticles, categories],
  );

  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 lg:px-8 lg:pt-10">
      {/* Japanese Portal Header */}
      <div className="mb-8 border-b-2 border-[#171717] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold tracking-[0.12em] text-[#333333]">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-3.5 w-1 bg-[#171717]" />
            {t("FTI UNAND / NEWSROOM")}
          </span>
          <span className="font-mono">{t(featuredArticle.date)}</span>
        </div>
        <h1 className="mt-3 text-[clamp(1.8rem,4vw,2.6rem)] font-black leading-[1.3] tracking-[0.03em]">
          {t("BERITA & INSPIRASI")}
        </h1>
        <p className="mt-2 max-w-2xl text-xs leading-[1.8] tracking-[0.03em] text-[#333333] sm:text-sm">
          {t(
            "Kabar, pencapaian, dan inovasi dari Fakultas Teknologi Informasi Universitas Andalas.",
          )}
        </p>
      </div>

      {/* 2-Column Japanese Portal Grid: Main Feed (Left) + Sidebar (Right) */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.65fr)_310px] lg:items-start lg:gap-10">
        {/* LEFT MAIN COLUMN */}
        <div className="min-w-0">
          {/* 特集 / PICKUP FEATURED STORY */}
          <div className="mb-10">
            <div className="mb-3 flex items-center gap-2">
              <span className="bg-[#171717] px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-white">
                特集
              </span>
              <span className="text-xs font-bold tracking-[0.1em] text-[#333333]">
                ピックアップ記事
              </span>
            </div>

            <article className="group grid gap-5 border border-[#171717]/30 bg-white/20 p-4 backdrop-blur-[2px] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center md:p-5">
              <button
                type="button"
                onClick={() => onSelectArticle(featuredArticle)}
                aria-label={t(featuredArticle.title)}
                className="relative block h-[220px] w-full cursor-pointer overflow-hidden border border-[#171717]/25 sm:h-[260px]"
              >
                <Image
                  src="/images/belajar/apa-yang-dipelajari/kolaborasi.webp"
                  alt={t(
                    "Mahasiswa FTI UNAND berdiskusi dan bekerja menggunakan laptop",
                  )}
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>

              <div className="flex flex-col justify-between">
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-[#333333]">
                    <time className="font-mono">{t(featuredArticle.date)}</time>
                    <span className="border border-[#171717] bg-white/40 px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#171717]">
                      {t(featuredArticle.category)}
                    </span>
                    {featuredArticle.readTime && (
                      <>
                        <span className="text-[#171717]/40">・</span>
                        <span>{t(featuredArticle.readTime)}</span>
                      </>
                    )}
                  </p>

                  <h2 className="mt-3 text-[clamp(1.2rem,2vw,1.5rem)] font-bold leading-[1.45] tracking-[0.02em]">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(featuredArticle)}
                      className="cursor-pointer text-left underline-offset-4 hover:underline"
                    >
                      {t(featuredArticle.title)}
                    </button>
                  </h2>

                  {featuredArticle.excerpt && (
                    <p className="mt-3 text-xs leading-[1.8] tracking-[0.02em] text-[#333333]">
                      {t(featuredArticle.excerpt)}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectArticle(featuredArticle)}
                  className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 border-b border-[#171717] pb-0.5 text-xs font-bold tracking-[0.06em] transition-opacity hover:opacity-70"
                >
                  {t("Baca Selengkapnya")}
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          </div>

          {/* 新着ニュース / LATEST NEWS FEED */}
          <div>
            <div className="mb-4 flex flex-col gap-4 border-b-2 border-[#171717] pb-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#333333]">
                  LATEST NEWS
                </p>
                <h2 className="mt-0.5 text-xl font-black tracking-[0.04em] sm:text-2xl">
                  新着ニュース
                </h2>
              </div>

              <label className="flex items-center gap-2 border border-[#171717]/35 bg-white/20 px-3 py-1.5 backdrop-blur-[2px]">
                <Search size={14} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder={t("Cari berita")}
                  aria-label={t("Cari berita")}
                  className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[#444444] sm:w-44"
                />
              </label>
            </div>

            <nav className="mb-5" aria-label="Filter kategori berita">
              <FilterPills
                options={categories.map((item) => ({
                  value: item,
                  label: t(item),
                }))}
                value={category}
                onChange={onCategoryChange}
                variant="editorial"
                size="sm"
                ariaLabel="Filter kategori berita"
                itemClassName="tracking-[0.04em]"
                inactiveClassName="border-[#171717]/30"
              />
            </nav>

            <FilterTransition
              transitionKey={`${locale}-${category}-${searchQuery}-${currentPage}`}
            >
              {pageArticles.length === 0 ? (
                <p className="border border-dashed border-[#171717]/35 py-12 text-center text-sm text-[#333333]">
                  {t("Belum ada berita dalam kategori ini.")}
                </p>
              ) : (
                <div>
                  {pageArticles.map((article) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      variant="shinbun"
                      onReadMore={onSelectArticle}
                    />
                  ))}
                </div>
              )}
            </FilterTransition>

            {/* Pagination */}
            <div className="mt-8 border-t border-[#171717] pt-6">
              <Pagination
                currentPage={currentPage}
                totalPages={pageCount}
                onPageChange={onPageChange}
              />
            </div>
          </div>
        </div>

        {/* RIGHT STICKY SIDEBAR (注目記事 + カテゴリー) */}
        <aside className="space-y-6 lg:sticky lg:top-28">
          <div className="border border-[#171717]/30 bg-white/20 p-4 backdrop-blur-[2px]">
            <h3 className="flex items-center gap-2 border-b-2 border-[#171717] pb-2.5 text-sm font-black tracking-[0.06em]">
              <span className="inline-block h-3.5 w-1 bg-[#171717]" />
              注目記事
            </h3>
            <ol className="divide-y divide-[#171717]/20">
              {pickupList.map((item, idx) => (
                <li key={item.id} className="py-3 first:pt-3 last:pb-0">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(item)}
                    className="group flex w-full cursor-pointer items-start gap-3 text-left"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#171717] font-mono text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] text-[#333333]">
                        {t(item.date)}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs font-bold leading-[1.55] tracking-[0.02em] text-[#171717] underline-offset-2 group-hover:underline">
                        {t(item.title)}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="border border-[#171717]/30 bg-white/20 p-4 backdrop-blur-[2px]">
            <h3 className="flex items-center gap-2 border-b-2 border-[#171717] pb-2.5 text-sm font-black tracking-[0.06em]">
              <span className="inline-block h-3.5 w-1 bg-[#171717]" />
              カテゴリー
            </h3>
            <ul className="mt-2 divide-y divide-[#171717]/15">
              {categories.map((item) => {
                const isActive = category === item;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onCategoryChange(item)}
                      className={`flex w-full cursor-pointer items-center justify-between py-2.5 text-xs transition-colors ${
                        isActive
                          ? "font-black text-[#171717]"
                          : "font-medium text-[#333333] hover:text-[#171717]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 ${
                            isActive ? "bg-[#171717]" : "bg-[#171717]/30"
                          }`}
                        />
                        {t(item)}
                      </span>
                      <span className="font-mono text-[11px] text-[#444444]">
                        ({categoryCounts[item] ?? 0})
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
