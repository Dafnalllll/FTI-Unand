"use client";

import { ArrowRight, Search } from "lucide-react";
import { NewsCard, type NewsArticle } from "@/components/card/berita";
import FilterPills, { FilterTransition } from "@/components/ui/FilterPills";
import Pagination from "@/components/ui/Pagination";
import { useLanguage } from "@/lib/i18n";

interface EditorialNewsFeedProps {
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

export default function EditorialNewsFeed({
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
}: EditorialNewsFeedProps) {
  const { locale, t } = useLanguage();
  const isEn = locale === "en";
  const mainArticle = pageArticles[0];
  const supportingArticles = pageArticles.slice(1);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
      <div
        className={`pt-5 ${
          isEn
            ? "border-t-4 border-double border-[#171717]"
            : "border-t-[3px] border-[#171717]"
        }`}
      >
        <div className="grid gap-6 md:grid-cols-[190px_1fr_auto_auto] md:items-center">
          {isEn ? (
            <h2 className="text-[clamp(2.2rem,3.8vw,3rem)] font-semibold leading-[0.98] tracking-[-0.025em] [font-family:var(--font-editorial-serif),Georgia,serif]">
              {t("Terbaru")}
              <br />
              {t("Cerita")}
            </h2>
          ) : (
            <h2 className="text-[clamp(2.25rem,4vw,3.15rem)] font-black leading-[0.88] tracking-[-0.055em]">
              {t("Cerita")}
              <br />
              {t("Terbaru")}
            </h2>
          )}

          <nav aria-label="Filter kategori berita">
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
              className="gap-x-1 gap-y-1"
              itemClassName="border-0 border-r border-[#bdbdbd] px-3 py-2 text-[11px] uppercase tracking-[0.08em] last:border-r-0 sm:px-5"
              inactiveClassName="bg-transparent hover:border-[#bdbdbd] hover:text-[#171717]"
              indicatorClassName="inset-0 bg-[#171717]"
            />
          </nav>

          <label className="flex items-center gap-2 border-b border-[#171717] px-2 py-2">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={t("Cari berita")}
              aria-label={t("Cari berita")}
              className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[#444444]"
            />
          </label>

          <a
            href="#"
            className="hidden items-center gap-2 border-b border-[#171717] pb-1 text-[11px] font-bold uppercase tracking-[0.12em] md:inline-flex"
          >
            {t("Lihat Semua Berita")}
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <FilterTransition
        transitionKey={`${locale}-${category}-${searchQuery}-${currentPage}`}
      >
          {pageArticles.length === 0 ? (
            <p className="py-12 text-sm text-[#444444]">
              {t("Belum ada berita dalam kategori ini.")}
            </p>
          ) : isEn ? (
            /* ENGLISH: 3-COLUMN CLASSIC BROADSHEET GRID WITH VERTICAL DIVIDERS */
            <div className="mt-8 grid divide-y divide-[#171717]/30 md:grid-cols-3 md:divide-x md:divide-y-0">
              {pageArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  variant="broadsheet"
                  onReadMore={onSelectArticle}
                />
              ))}
            </div>
          ) : (
            /* INDONESIAN: ASYMMETRIC 1 FEATURED + 2 SUPPORTING SPLIT */
            <div className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.75fr)]">
              {mainArticle && (
                <NewsCard
                  article={mainArticle}
                  variant="featured"
                  onReadMore={onSelectArticle}
                />
              )}

              <div>
                {supportingArticles.map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    variant="compact"
                    onReadMore={onSelectArticle}
                  />
                ))}
              </div>
            </div>
          )}
        </FilterTransition>

      <div className="mt-12 border-t border-[#171717] pt-6">
        <Pagination
          currentPage={currentPage}
          totalPages={pageCount}
          onPageChange={onPageChange}
        />
      </div>
    </section>
  );
}
