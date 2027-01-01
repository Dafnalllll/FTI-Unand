"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { NewsArticle } from "@/components/card/berita";
import { useLanguage } from "@/lib/i18n";

interface EditorialNewsHeroProps {
  featuredArticle: NewsArticle;
  onSelectArticle: (article: NewsArticle) => void;
}

export default function EditorialNewsHero({
  featuredArticle,
  onSelectArticle,
}: EditorialNewsHeroProps) {
  const { locale, t } = useLanguage();
  const isEn = locale === "en";

  return (
    <section className="mx-auto max-w-7xl px-5 pb-10 pt-8 lg:px-8 lg:pb-12 lg:pt-10">
      {isEn ? (
        /* ENGLISH: CLASSIC INTERNATIONAL BROADSHEET FRONT PAGE */
        <div>
          <div className="border-y-4 border-double border-[#171717] bg-white/15 px-4 py-5 text-center backdrop-blur-[2px]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/25 pb-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#333333]">
              <span>{t("FTI UNAND / NEWSROOM")}</span>
              <span>VOL. XIV — ANDALAS UNIVERSITY PRESS</span>
              <span>{t(featuredArticle.date)}</span>
            </div>
            <h1 className="mt-4 text-[clamp(2.5rem,6vw,4.7rem)] font-semibold leading-[0.96] tracking-[-0.02em] [font-family:var(--font-editorial-serif),Georgia,serif]">
              {t("BERITA & INSPIRASI")}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-[#333333]">
              {t(
                "Kabar, pencapaian, dan inovasi dari Fakultas Teknologi Informasi Universitas Andalas.",
              )}
            </p>
          </div>

          <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] lg:items-stretch">
            <div className="flex flex-col border border-[#171717]/30 bg-white/15 p-2.5 backdrop-blur-[2px]">
              <div className="relative h-[270px] w-full overflow-hidden sm:h-[360px] lg:h-[390px]">
                <Image
                  src="/images/belajar/apa-yang-dipelajari/kolaborasi.webp"
                  alt={t(
                    "Mahasiswa FTI UNAND berdiskusi dan bekerja menggunakan laptop",
                  )}
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 border-t border-[#171717]/20 pt-2 text-[11px] italic text-[#333333] [font-family:var(--font-editorial-serif),Georgia,serif]">
                {t(
                  "Mahasiswa FTI UNAND berdiskusi dan bekerja menggunakan laptop",
                )}
              </p>
            </div>

            <article className="flex flex-col justify-between border-t border-[#171717] pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#333333]">
                  {t("01 / Featured Story")}
                </p>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em]">
                  {t(featuredArticle.category)}
                  <span className="px-2 text-[#171717]/40">|</span>
                  <span className="font-medium text-[#333333]">
                    {t(featuredArticle.date)}
                  </span>
                  {featuredArticle.readTime && (
                    <>
                      <span className="px-2 text-[#171717]/40">|</span>
                      <span className="font-medium text-[#333333]">
                        {t(featuredArticle.readTime)}
                      </span>
                    </>
                  )}
                </p>
                <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.65rem)] font-semibold leading-[1.06] tracking-[-0.02em] [font-family:var(--font-editorial-serif),Georgia,serif]">
                  {t(featuredArticle.title)}
                </h2>
                {featuredArticle.excerpt && (
                  <p className="mt-4 text-sm leading-7 text-[#2f2f2f] first-letter:float-left first-letter:mr-2 first-letter:pt-1 first-letter:text-4xl first-letter:font-bold first-letter:leading-none first-letter:[font-family:var(--font-editorial-serif),Georgia,serif]">
                    {t(featuredArticle.excerpt)}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectArticle(featuredArticle)}
                className="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 border-b border-[#171717] pb-1 text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
              >
                {t("Baca Selengkapnya")}
                <ArrowRight size={15} />
              </button>
            </article>
          </div>
        </div>
      ) : (
        /* INDONESIAN: MODERN ASYMMETRIC 3-COLUMN SPLIT NEWSROOM */
        <div className="grid gap-7 lg:grid-cols-[minmax(250px,0.85fr)_minmax(0,1.75fr)_minmax(260px,0.85fr)] lg:items-stretch">
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
                <span className="h-1.5 w-1.5 bg-[#171717]" />
                {t("FTI UNAND / NEWSROOM")}
              </p>
              <h1 className="mt-6 max-w-full text-[clamp(3rem,8vw,4.5rem)] font-black leading-[0.84] tracking-[-0.06em] lg:text-[clamp(2.1rem,3.5vw,3.1rem)]">
                {t("BERITA & INSPIRASI")}
              </h1>
              <p className="mt-6 max-w-60 text-[11px] font-bold uppercase leading-5 tracking-[0.15em] text-[#333333]">
                {t(
                  "Kabar, pencapaian, dan inovasi dari Fakultas Teknologi Informasi Universitas Andalas.",
                )}
              </p>
            </div>
            <div className="mt-8 hidden h-[2px] w-14 bg-[#171717] lg:block" />
          </div>

          <div className="relative h-[280px] w-full overflow-hidden border border-[#171717]/25 sm:h-[360px] lg:h-[370px]">
            <Image
              src="/images/belajar/apa-yang-dipelajari/kolaborasi.webp"
              alt={t(
                "Mahasiswa FTI UNAND berdiskusi dan bekerja menggunakan laptop",
              )}
              fill
              priority
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          <article className="flex flex-col border border-[#171717]/25 bg-white/20 p-5 backdrop-blur-[2px]">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em]">
              {t("01 / Featured Story")}
            </p>
            <div className="mt-4 flex flex-1 flex-col border-t border-[#171717] pt-4">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.15rem)] font-black leading-[1.04] tracking-[-0.04em]">
                {t(featuredArticle.title)}
              </h2>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.08em]">
                {t(featuredArticle.category)}{" "}
                <span className="px-1.5 text-[#171717]/40">•</span>
                <span className="text-[#333333]">
                  {t(featuredArticle.date)}
                </span>
                {featuredArticle.readTime && (
                  <>
                    <span className="px-1.5 text-[#171717]/40">•</span>
                    <span className="text-[#333333]">
                      {t(featuredArticle.readTime)}
                    </span>
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() => onSelectArticle(featuredArticle)}
                className="mt-auto inline-flex w-fit cursor-pointer items-center gap-2 border-b border-[#171717] pb-1 pt-6 text-[11px] font-bold uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
              >
                {t("Baca Selengkapnya")}
                <ArrowRight size={15} />
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
