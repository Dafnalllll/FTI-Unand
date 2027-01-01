"use client";

import {
  Briefcase,
  Globe,
  LayoutGrid,
  MapPin,
  Search,
  type LucideIcon,
} from "lucide-react";
import FilterPills from "@/components/ui/FilterPills";
import Select from "@/components/ui/Select";
import { useLanguage } from "@/lib/i18n";

export type FilterType = "Semua" | "Magang" | "Pertukaran";

interface LowonganFilterProps {
  activeType: FilterType;
  search: string;
  location: string;
  onTypeChange: (type: FilterType) => void;
  onSearchChange: (value: string) => void;
  onLocationChange: (value: string) => void;
}

interface TabOption {
  value: FilterType;
  label: string;
  icon: LucideIcon;
}

const TABS: TabOption[] = [
  { value: "Semua", label: "Semua Lowongan", icon: LayoutGrid },
  { value: "Magang", label: "Magang", icon: Briefcase },
  { value: "Pertukaran", label: "Pertukaran", icon: Globe },
];

const LOCATION_OPTIONS = [
  { value: "", label: "Semua Lokasi" },
  { value: "Indonesia", label: "Indonesia" },
  { value: "Luar Negeri", label: "Luar Negeri" },
];

export default function LowonganFilter({
  activeType,
  search,
  location,
  onTypeChange,
  onSearchChange,
  onLocationChange,
}: LowonganFilterProps) {
  const { t } = useLanguage();

  const locationOptions = LOCATION_OPTIONS.map((option) => ({
    value: option.value,
    label: t(option.label),
  }));

  return (
    <div className="grid gap-5">
      {/* Type tabs */}
      <FilterPills
        options={TABS.map(({ value, label, icon }) => ({
          value,
          label: t(label),
          icon,
        }))}
        value={activeType}
        onChange={onTypeChange}
        variant="pill"
        size="lg"
        ariaLabel={t("Filter jenis lowongan")}
        className="gap-3"
        inactiveClassName="text-slate-600 hover:border-gray-400 hover:text-gray-600"
        indicatorClassName="bg-slate-900"
      />

      {/* Search + Location */}
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_250px]">
        {/* Search input */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t("Cari lowongan, perusahaan, atau lokasi...")}
            className="
              h-11 w-full rounded-xl border border-slate-200 bg-slate-50
              pl-11 pr-4 text-sm text-slate-700 outline-none
              transition-all duration-200
              placeholder:text-slate-400
              focus:border-slate-900 focus:bg-white focus:ring-2 focus:ring-slate-900/10
            "
          />
        </div>

        {/* Global location dropdown */}
        <Select
          value={location}
          onChange={onLocationChange}
          options={locationOptions}
          icon={MapPin}
          ariaLabel={t("Semua Lokasi")}
          className="w-full"
        />
      </div>
    </div>
  );
}
