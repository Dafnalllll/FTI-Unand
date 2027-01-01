"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Layers3,
  Plus,
  Search,
} from "lucide-react";
import ProgramFormModal, {
  type ProgramFormValues,
} from "@/components/admin/ProgramFormModal";
import ProgramDetailModal from "@/components/admin/program/ProgramDetailModal";
import ProgramTable from "@/components/admin/program/ProgramTable";
import FilterPills from "@/components/ui/FilterPills";
import FormModal from "@/components/ui/FormModal";
import Select from "@/components/ui/Select";
import {
  BEASISWA_CATEGORIES,
  MAGANG_CATEGORIES,
  initialProgramItems,
  type ProgramItem,
  type ProgramStatus,
  type ProgramType,
} from "@/data/program";

type TypeFilter = "semua" | ProgramType;
type SortOption = "Terbaru" | "A-Z";

const SORT_OPTIONS: readonly { value: SortOption; label: string }[] = [
  { value: "Terbaru", label: "Terbaru" },
  { value: "A-Z", label: "Judul A-Z" },
];

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function AdminProgramPage() {
  const [programs, setPrograms] = useState<ProgramItem[]>(initialProgramItems);
  const [activeType, setActiveType] = useState<TypeFilter>("semua");
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [sortBy, setSortBy] = useState<SortOption>("Terbaru");
  const [query, setQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editingItem, setEditingItem] = useState<ProgramItem | null>(null);
  const [detailItem, setDetailItem] = useState<ProgramItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<ProgramItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2800);
  };

  const beasiswaCount = useMemo(
    () => programs.filter((item) => item.type === "beasiswa").length,
    [programs],
  );
  const magangCount = useMemo(
    () => programs.filter((item) => item.type === "magang").length,
    [programs],
  );

  const typeOptions = useMemo(
    () => [
      {
        value: "semua" as TypeFilter,
        label: "Semua Program",
        icon: Layers3,
        count: programs.length,
      },
      {
        value: "beasiswa" as TypeFilter,
        label: "Beasiswa",
        icon: Award,
        count: beasiswaCount,
      },
      {
        value: "magang" as TypeFilter,
        label: "Magang & MBKM",
        icon: Briefcase,
        count: magangCount,
      },
    ],
    [programs.length, beasiswaCount, magangCount],
  );

  const contextualCategories = useMemo(() => {
    if (activeType === "beasiswa") return ["Semua", ...BEASISWA_CATEGORIES];
    if (activeType === "magang") return ["Semua", ...MAGANG_CATEGORIES];
    return [];
  }, [activeType]);

  const handleTypeChange = (nextType: TypeFilter) => {
    setActiveType(nextType);
    setActiveCategory("Semua");
  };

  const filteredPrograms = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const list = programs.filter((item) => {
      const matchType = activeType === "semua" || item.type === activeType;
      const matchCategory =
        activeType === "semua" ||
        activeCategory === "Semua" ||
        item.category === activeCategory;
      const matchQuery =
        trimmed === "" ||
        item.title.toLowerCase().includes(trimmed) ||
        item.provider.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed);
      return matchType && matchCategory && matchQuery;
    });

    if (sortBy === "A-Z") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [programs, activeType, activeCategory, query, sortBy]);

  const defaultModalType: ProgramType =
    activeType === "magang" ? "magang" : "beasiswa";

  const openCreateModal = () => {
    setModalMode("create");
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item: ProgramItem) => {
    setModalMode("edit");
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleSaveProgram = (values: ProgramFormValues) => {
    if (modalMode === "create") {
      const slug = values.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const newItem: ProgramItem = {
        id: `${values.type}-${slug || "item"}-${Date.now()}`,
        ...values,
        updatedAt: getTodayDateString(),
      };
      setPrograms((prev) => [newItem, ...prev]);
      showToast(`"${newItem.title}" ditambahkan.`);
    } else if (editingItem) {
      setPrograms((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                ...values,
                updatedAt: getTodayDateString(),
              }
            : item,
        ),
      );
      showToast(`"${values.title}" diperbarui.`);
    }

    setModalOpen(false);
    setEditingItem(null);
  };

  const handleToggleStatus = (item: ProgramItem) => {
    const nextStatus: ProgramStatus =
      item.status === "Aktif" ? "Draft" : "Aktif";
    setPrograms((prev) =>
      prev.map((entry) =>
        entry.id === item.id
          ? { ...entry, status: nextStatus, updatedAt: getTodayDateString() }
          : entry,
      ),
    );
    showToast(`Status diubah ke ${nextStatus}.`);
  };

  const handleConfirmDelete = () => {
    if (!deletingItem) return;
    const deletedTitle = deletingItem.title;
    setPrograms((prev) => prev.filter((item) => item.id !== deletingItem.id));
    setDeletingItem(null);
    showToast(`"${deletedTitle}" dihapus.`);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-950/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-800/70">
            Program FTI
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Magang &amp; Beasiswa
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-800/80">
            <span>
              {programs.length} program ({beasiswaCount} beasiswa ·{" "}
              {magangCount} magang)
            </span>
            <span className="text-slate-950/30">|</span>
            <Link
              href="/program"
              className="inline-flex items-center gap-1 underline decoration-slate-950/30 underline-offset-4 transition hover:text-slate-950"
            >
              <span>/program</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <Link
              href="/program/beasiswa"
              className="inline-flex items-center gap-1 underline decoration-slate-950/30 underline-offset-4 transition hover:text-slate-950"
            >
              <span>/program/beasiswa</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <Link
              href="/program/magang"
              className="inline-flex items-center gap-1 underline decoration-slate-950/30 underline-offset-4 transition hover:text-slate-950"
            >
              <span>/program/magang</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex h-10 w-fit cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Program</span>
        </button>
      </div>

      {/* Primary Type Switcher + Search & Sort */}
      <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <FilterPills
          options={typeOptions}
          value={activeType}
          onChange={handleTypeChange}
          variant="pill"
          size="md"
          ariaLabel="Filter jenis program"
        />

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama program atau mitra..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 shadow-xs outline-none transition placeholder:text-slate-400 focus:border-slate-950 sm:w-60"
            />
          </div>

          <Select
            value={sortBy}
            onChange={setSortBy}
            options={SORT_OPTIONS}
            ariaLabel="Urutkan program"
            align="right"
            className="sm:min-w-[150px]"
          />
        </div>
      </div>

      {/* Contextual Category Sub-Filter */}
      <AnimatePresence initial={false}>
        {contextualCategories.length > 0 && (
          <motion.div
            key={activeType}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-800/70">
                Kategori {activeType === "beasiswa" ? "Beasiswa" : "Magang"}:
              </span>
              <FilterPills
                options={contextualCategories.map((cat) => ({
                  value: cat,
                  label: cat,
                }))}
                value={activeCategory}
                onChange={setActiveCategory}
                variant="pill"
                size="sm"
                ariaLabel="Filter kategori program"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Program Table */}
      <ProgramTable
        programs={filteredPrograms}
        transitionKey={`${activeType}-${activeCategory}-${sortBy}-${query.trim()}`}
        onDetail={setDetailItem}
        onEdit={openEditModal}
        onDelete={setDeletingItem}
        onToggleStatus={handleToggleStatus}
        onCreate={openCreateModal}
      />

      {/* Create / Edit Modal */}
      <ProgramFormModal
        key={`${modalMode}-${editingItem?.id ?? defaultModalType}-${modalOpen ? "open" : "closed"}`}
        isOpen={modalOpen}
        mode={modalMode}
        defaultType={defaultModalType}
        initialData={editingItem}
        onClose={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSaveProgram}
      />

      {/* Detail Modal */}
      <ProgramDetailModal
        program={detailItem}
        onClose={() => setDetailItem(null)}
        onEdit={openEditModal}
      />

      {/* Delete Confirmation */}
      <FormModal
        isOpen={Boolean(deletingItem)}
        onClose={() => setDeletingItem(null)}
        title="Hapus Program?"
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeletingItem(null)}
              className="h-9 cursor-pointer rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 transition hover:border-slate-400"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="h-9 cursor-pointer rounded-full bg-red-600 px-4 text-xs font-bold text-white transition hover:bg-red-700"
            >
              Hapus
            </button>
          </>
        }
      >
        {deletingItem && (
          <p className="text-sm text-slate-600">
            Hapus{" "}
            <span className="font-bold text-slate-950">
              &ldquo;{deletingItem.title}&rdquo;
            </span>{" "}
            dari daftar program?
          </p>
        )}
      </FormModal>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-6 right-6 z-50 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-bold text-white shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
