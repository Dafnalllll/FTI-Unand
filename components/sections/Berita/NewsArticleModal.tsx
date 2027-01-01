"use client";

import Image from "next/image";
import type { NewsArticle } from "@/components/card/berita";
import Modal from "@/components/ui/Modal";
import { useLanguage } from "@/lib/i18n";

interface NewsArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export default function NewsArticleModal({
  article,
  onClose,
}: NewsArticleModalProps) {
  const { locale, t } = useLanguage();
  const isJa = locale === "ja";
  const isEn = locale === "en";

  const headerMeta = article ? (
    isJa ? (
      <span className="flex flex-wrap items-center gap-2 tracking-[0.06em]">
        <time>{t(article.date)}</time>
        <span className="border border-white/50 px-1.5 py-0.5 text-[10px] leading-none text-white">
          {t(article.category)}
        </span>
      </span>
    ) : (
      <span>
        {t(article.category)} {"//"} {t(article.date)}
      </span>
    )
  ) : null;

  return (
    <Modal
      isOpen={Boolean(article)}
      onClose={onClose}
      size="lg"
      headerMeta={headerMeta}
      ariaLabelledBy={article ? `news-modal-title-${article.id}` : undefined}
      closeLabel={t("Tutup detail berita")}
    >
      {article && (
        <div className="grid md:grid-cols-[1.05fr_0.95fr]">
          <div className="relative h-64 w-full border-b border-white/15 md:h-auto md:min-h-[430px] md:border-b-0 md:border-r">
            <Image
              src={article.image}
              alt={t(article.title)}
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex max-h-[75vh] flex-col overflow-y-auto p-6 sm:p-8">
            <h2
              id={`news-modal-title-${article.id}`}
              className={
                isJa
                  ? "text-[clamp(1.4rem,2.8vw,1.9rem)] font-bold leading-[1.38] tracking-[0.02em] text-white"
                  : isEn
                    ? "text-[clamp(1.65rem,3.6vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white [font-family:var(--font-editorial-serif),Georgia,serif]"
                    : "text-[clamp(1.6rem,3.6vw,2.2rem)] font-black leading-[1.06] tracking-[-0.04em] text-white"
              }
            >
              {t(article.title)}
            </h2>

            {article.readTime && (
              <p
                className={`mt-4 font-mono font-bold text-white/60 ${
                  isJa
                    ? "text-[11px] tracking-[0.06em]"
                    : "text-[10px] uppercase tracking-[0.14em]"
                }`}
              >
                {t(article.readTime)}
              </p>
            )}

            <div className="my-5 h-px w-full bg-white/20" />

            {article.excerpt && (
              <p
                className={`text-sm text-white/80 ${
                  isJa ? "leading-[1.9] tracking-[0.02em]" : "leading-7"
                }`}
              >
                {t(article.excerpt)}
              </p>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
