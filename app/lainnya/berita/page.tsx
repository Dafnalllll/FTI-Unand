"use client";

import { useCallback, useMemo, useState } from "react";
import type { NewsArticle } from "@/components/card/berita";
import EditorialNewsFeed from "@/components/sections/Berita/EditorialNewsFeed";
import EditorialNewsHero from "@/components/sections/Berita/EditorialNewsHero";
import JapaneseNewsLayout from "@/components/sections/Berita/JapaneseNewsLayout";
import NewsArticleModal from "@/components/sections/Berita/NewsArticleModal";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  featuredArticle,
  NEWS_CATEGORIES,
  NEWS_PAGE_SIZE,
  newsArticles,
} from "@/data/berita";
import { useLanguage } from "@/lib/i18n";

export default function NewsPage() {
  const { locale, t } = useLanguage();
  const isJa = locale === "ja";

  const [category, setCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null,
  );

  const closeArticleModal = useCallback(() => setSelectedArticle(null), []);

  const handleCategoryChange = useCallback((nextCategory: string) => {
    setCategory(nextCategory);
    setCurrentPage(1);
  }, []);

  const handleSearchChange = useCallback((nextQuery: string) => {
    setSearchQuery(nextQuery);
    setCurrentPage(1);
  }, []);

  const filteredArticles = useMemo(() => {
    const categoryArticles =
      category === "Semua"
        ? newsArticles
        : newsArticles.filter((article) => article.category === category);

    const query = searchQuery.trim().toLowerCase();
    if (!query) return categoryArticles;

    return categoryArticles.filter(
      (article) =>
        t(article.title).toLowerCase().includes(query) ||
        t(article.category).toLowerCase().includes(query),
    );
  }, [category, searchQuery, t]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredArticles.length / NEWS_PAGE_SIZE),
  );
  const pageArticles = filteredArticles.slice(
    (currentPage - 1) * NEWS_PAGE_SIZE,
    currentPage * NEWS_PAGE_SIZE,
  );

  return (
    <div
      className={`min-h-screen text-[#171717] ${
        isJa
          ? "[font-family:var(--font-noto-jp),'Hiragino_Kaku_Gothic_ProN','Yu_Gothic',sans-serif]"
          : "[font-family:var(--font-jakarta),Arial,sans-serif]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 pt-32 lg:px-8">
        <Breadcrumb items={[{ label: "Lainnya" }, { label: "Berita" }]} />
      </div>

      {isJa ? (
        <JapaneseNewsLayout
          featuredArticle={featuredArticle}
          allArticles={newsArticles}
          categories={NEWS_CATEGORIES}
          category={category}
          searchQuery={searchQuery}
          pageArticles={pageArticles}
          currentPage={currentPage}
          pageCount={pageCount}
          onCategoryChange={handleCategoryChange}
          onSearchChange={handleSearchChange}
          onPageChange={setCurrentPage}
          onSelectArticle={setSelectedArticle}
        />
      ) : (
        <>
          <EditorialNewsHero
            featuredArticle={featuredArticle}
            onSelectArticle={setSelectedArticle}
          />
          <EditorialNewsFeed
            categories={NEWS_CATEGORIES}
            category={category}
            searchQuery={searchQuery}
            pageArticles={pageArticles}
            currentPage={currentPage}
            pageCount={pageCount}
            onCategoryChange={handleCategoryChange}
            onSearchChange={handleSearchChange}
            onPageChange={setCurrentPage}
            onSelectArticle={setSelectedArticle}
          />
        </>
      )}

      <NewsArticleModal
        article={selectedArticle}
        onClose={closeArticleModal}
      />
    </div>
  );
}
