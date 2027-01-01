"use client";

import { CalendarDays, Grid2X2, Images } from "lucide-react";
import FilterPills from "@/components/ui/FilterPills";
import Select from "@/components/ui/Select";
import { useLanguage } from "@/lib/i18n";

interface GalleryFilterBarProps {
  activeTab: "albums" | "photos";
  categories: string[];
  category: string;
  yearOptions: string[];
  year: string;
  onTabChange: (tab: "albums" | "photos") => void;
  onCategoryChange: (category: string) => void;
  onYearChange: (year: string) => void;
}

export default function GalleryFilterBar({
  activeTab,
  categories,
  category,
  yearOptions,
  year,
  onTabChange,
  onCategoryChange,
  onYearChange,
}: GalleryFilterBarProps) {
  const { t } = useLanguage();

  const formattedYearOptions = yearOptions.map((option) => ({
    value: option,
    label: option === "Semua Tahun" ? t(option) : option,
  }));

  return (
    <div className="border-t-[3px] border-[#171717] pt-5">
      {/* Mode Tabs + Year Dropdown */}
      <div className="flex flex-col gap-4 border-b border-[#171717]/25 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterPills
          options={[
            {
              value: "albums" as const,
              label: `01 / ${t("Album Kegiatan")}`,
              icon: Grid2X2,
            },
            {
              value: "photos" as const,
              label: `02 / ${t("Semua Foto")}`,
              icon: Images,
            },
          ]}
          value={activeTab}
          onChange={onTabChange}
          variant="editorial"
          size="sm"
          role="tablist"
          ariaLabel={t("Galeri")}
          className="gap-2"
          itemClassName="px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] gap-2"
          inactiveClassName="bg-transparent"
        />

        {/* Global Year Dropdown */}
        <Select
          value={year}
          onChange={onYearChange}
          options={formattedYearOptions}
          prefix={t("Tahun")}
          icon={CalendarDays}
          ariaLabel={t("Tahun")}
          align="right"
          className="w-full sm:w-56"
        />
      </div>

      {/* Kinetic Category Filter Strip */}
      <nav className="py-4" aria-label={t("Galeri")}>
        <FilterPills
          options={categories.map((item) => ({
            value: item,
            label: t(item),
          }))}
          value={category}
          onChange={onCategoryChange}
          variant="editorial"
          size="sm"
          ariaLabel={t("Galeri")}
          itemClassName="px-3.5 py-2 text-[11px] uppercase tracking-[0.1em]"
          inactiveClassName="border-[#171717]/20 bg-transparent"
        />
      </nav>
    </div>
  );
}
