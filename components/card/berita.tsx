"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export type NewsArticle = {
  id: number;
  category: string;
  date: string;
  title: string;
  excerpt?: string;
  image: string;
  readTime?: string;
};

export type NewsCardVariant = "featured" | "compact" | "broadsheet" | "shinbun";

export function NewsCard({
  article,
  featured = false,
  variant,
  onReadMore,
}: {
  article: NewsArticle;
  featured?: boolean;
  variant?: NewsCardVariant;
  onReadMore: (article: NewsArticle) => void;
}) {
  const { t } = useLanguage();
  const resolvedVariant: NewsCardVariant =
    variant ?? (featured ? "featured" : "compact");

  // ENGLISH BROADSHEET COLUMN CARD
  if (resolvedVariant === "broadsheet") {
    return (
      <article className="group flex flex-col justify-between py-6 transition-colors first:pt-0 md:px-6 md:py-2 md:first:pl-0 md:last:pr-0">
        <div>
          <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#171717]">
            <span>{t(article.category)}</span>
            <span className="text-[#171717]/40">|</span>
            <span className="font-medium text-[#333333]">
              {t(article.date)}
            </span>
          </p>

          <button
            type="button"
            onClick={() => onReadMore(article)}
            className="relative mb-4 block h-[200px] w-full cursor-pointer overflow-hidden border border-[#171717]/30 text-left"
            aria-label={t(article.title)}
          >
            <Image
              src={article.image}
              alt={t(article.title)}
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </button>

          <h3 className="text-[clamp(1.25rem,1.9vw,1.55rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#171717] [font-family:var(--font-editorial-serif),Georgia,serif]">
            <button
              type="button"
              onClick={() => onReadMore(article)}
              className="cursor-pointer text-left transition-opacity hover:opacity-75"
            >
              {t(article.title)}
            </button>
          </h3>

          {article.excerpt && (
            <p className="mt-3 text-sm leading-6 text-[#333333]">
              {t(article.excerpt)}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onReadMore(article)}
          className="mt-5 inline-flex w-fit cursor-pointer items-center gap-2 border-b border-[#171717] pb-1 text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
        >
          {t("Baca Selengkapnya")}
          <ArrowRight
            size={14}
            strokeWidth={1.8}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </button>
      </article>
    );
  }

  // JAPANESE NEWS PORTAL / UNIVERSITY FEED ROW (UTOKYO / NHK STYLE)
  if (resolvedVariant === "shinbun") {
    return (
      <article className="group grid grid-cols-[minmax(0,1fr)_110px] items-start gap-4 border-b border-[#171717]/25 px-2 py-4 transition-colors duration-200 first:border-t first:border-[#171717]/25 hover:bg-white/25 sm:grid-cols-[minmax(0,1fr)_160px] sm:gap-5 sm:px-3">
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <time className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#333333]">
              {t(article.date)}
            </time>
            <span className="border border-[#171717] bg-white/40 px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#171717]">
              {t(article.category)}
            </span>
          </div>

          <h3 className="text-[0.98rem] font-bold leading-[1.48] tracking-[0.02em] text-[#171717] [font-family:var(--font-noto-jp),sans-serif] sm:text-[1.08rem]">
            <button
              type="button"
              onClick={() => onReadMore(article)}
              className="cursor-pointer text-left underline-offset-4 transition-opacity hover:underline hover:opacity-80"
            >
              {t(article.title)}
            </button>
          </h3>

          {article.excerpt && (
            <p className="mt-1.5 line-clamp-2 hidden text-xs leading-[1.75] tracking-[0.02em] text-[#333333] sm:block">
              {t(article.excerpt)}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onReadMore(article)}
          aria-label={t(article.title)}
          className="relative block h-[78px] w-full cursor-pointer overflow-hidden border border-[#171717]/30 sm:h-[100px]"
        >
          <Image
            src={article.image}
            alt={t(article.title)}
            fill
            loading="eager"
            sizes="(max-width: 640px) 110px, 160px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        </button>
      </article>
    );
  }

  // INDONESIAN DEFAULT (FEATURED + COMPACT SPLIT)
  const isFeatured = resolvedVariant === "featured";

  return (
    <article
      className={
        isFeatured
          ? "group grid gap-6 border border-[#171717]/20 bg-white/20 p-4 backdrop-blur-[2px] md:grid-cols-[minmax(0,1.45fr)_minmax(250px,0.85fr)] md:p-5"
          : "group grid grid-cols-[140px_minmax(0,1fr)] gap-4 border-t border-[#171717]/25 py-4 transition-colors first:border-t-0 first:pt-0 hover:bg-white/15 sm:grid-cols-[175px_minmax(0,1fr)]"
      }
    >
      <button
        type="button"
        onClick={() => onReadMore(article)}
        aria-label={t(article.title)}
        className={
          isFeatured
            ? "relative block h-[260px] w-full cursor-pointer overflow-hidden border border-[#171717]/20 sm:h-[300px] md:h-[320px]"
            : "relative block h-[105px] w-full cursor-pointer overflow-hidden border border-[#171717]/20 sm:h-[120px]"
        }
      >
        <Image
          src={article.image}
          alt={t(article.title)}
          fill
          loading="eager"
          sizes={isFeatured ? "(max-width: 768px) 100vw, 55vw" : "180px"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {isFeatured && (
          <span className="pointer-events-none absolute left-3 top-3 bg-[#171717] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
            {t(article.category)}
          </span>
        )}
      </button>

      <div className={isFeatured ? "flex flex-col justify-between" : "min-w-0"}>
        <div>
          <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]">
            {t(article.category)}{" "}
            <span className="px-1.5 text-[#171717]/40">•</span>
            <span className="text-[#333333]">{t(article.date)}</span>
          </p>

          <h3
            className={
              isFeatured
                ? "max-w-[620px] text-[clamp(1.45rem,2.7vw,2.1rem)] font-black leading-[1.05] tracking-[-0.035em]"
                : "text-[clamp(1rem,1.6vw,1.25rem)] font-bold leading-[1.12] tracking-[-0.025em]"
            }
          >
            <button
              type="button"
              onClick={() => onReadMore(article)}
              className="cursor-pointer text-left transition-opacity hover:opacity-75"
            >
              {t(article.title)}
            </button>
          </h3>

          {isFeatured && article.excerpt && (
            <p className="mt-3.5 max-w-[510px] text-sm leading-6 text-[#333333]">
              {t(article.excerpt)}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onReadMore(article)}
          className="mt-4 inline-flex w-fit cursor-pointer items-center gap-2 border-b border-[#171717] pb-1 text-[11px] font-bold uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
        >
          {t("Baca Selengkapnya")}
          <ArrowRight
            size={14}
            strokeWidth={1.8}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </button>
      </div>
    </article>
  );
}
