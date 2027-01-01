"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  GraduationCap,
  Grid2X2,
  Landmark,
  Layers3,
  Plus,
  Search,
  Users,
} from "lucide-react";
import DocumentFormModal, {
  type DocumentFormValues,
} from "@/components/admin/DocumentFormModal";
import SuratDetailModal from "@/components/admin/surat/SuratDetailModal";
import SuratTable from "@/components/admin/surat/SuratTable";
import FilterPills from "@/components/ui/FilterPills";
import FormModal from "@/components/ui/FormModal";
import Select from "@/components/ui/Select";
import {
  initialDownloadDocuments,
  type DocumentStatus,
  type DownloadCategory,
  type DownloadDocument,
} from "@/data/download";

type CategoryFilter = "Semua" | DownloadCategory;
type SortOption = "Terbaru" | "Terpopuler" | "A-Z";

const SORT_OPTIONS: readonly { value: SortOption; label: string }[] = [
  { value: "Terbaru", label: "Terbaru" },
  { value: "Terpopuler", label: "Terpopuler" },
  { value: "A-Z", label: "A-Z" },
];

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function AdminSuratPage() {
  const [documents, setDocuments] = useState<DownloadDocument[]>(
    initialDownloadDocuments,
  );
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Semua");
  const [sortBy, setSortBy] = useState<SortOption>("Terbaru");
  const [query, setQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editingDoc, setEditingDoc] = useState<DownloadDocument | null>(null);
  const [detailDoc, setDetailDoc] = useState<DownloadDocument | null>(null);
  const [deletingDoc, setDeletingDoc] = useState<DownloadDocument | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2800);
  };

  const categoryCounts = useMemo(
    () => ({
      Semua: documents.length,
      Akademik: documents.filter((doc) => doc.category === "Akademik").length,
      Kemahasiswaan: documents.filter((doc) => doc.category === "Kemahasiswaan")
        .length,
      Administrasi: documents.filter((doc) => doc.category === "Administrasi")
        .length,
      Lainnya: documents.filter((doc) => doc.category === "Lainnya").length,
    }),
    [documents],
  );

  const categoryOptions = useMemo(
    () => [
      {
        value: "Semua" as CategoryFilter,
        label: "Semua Dokumen",
        icon: Layers3,
        count: categoryCounts.Semua,
      },
      {
        value: "Akademik" as CategoryFilter,
        label: "Akademik",
        icon: GraduationCap,
        count: categoryCounts.Akademik,
      },
      {
        value: "Kemahasiswaan" as CategoryFilter,
        label: "Kemahasiswaan",
        icon: Users,
        count: categoryCounts.Kemahasiswaan,
      },
      {
        value: "Administrasi" as CategoryFilter,
        label: "Administrasi",
        icon: Landmark,
        count: categoryCounts.Administrasi,
      },
      {
        value: "Lainnya" as CategoryFilter,
        label: "Lainnya",
        icon: Grid2X2,
        count: categoryCounts.Lainnya,
      },
    ],
    [categoryCounts],
  );

  const filteredDocuments = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const list = documents.filter((item) => {
      const matchCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchQuery =
        trimmed === "" ||
        item.title.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.fileName.toLowerCase().includes(trimmed);
      return matchCategory && matchQuery;
    });

    if (sortBy === "Terpopuler") {
      return [...list].sort((a, b) => b.popularity - a.popularity);
    }
    if (sortBy === "A-Z") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [documents, activeCategory, query, sortBy]);

  const activeCount = useMemo(
    () => documents.filter((doc) => doc.status === "Aktif").length,
    [documents],
  );
  const draftCount = documents.length - activeCount;

  const openCreateModal = () => {
    setModalMode("create");
    setEditingDoc(null);
    setModalOpen(true);
  };

  const openEditModal = (doc: DownloadDocument) => {
    setModalMode("edit");
    setEditingDoc(doc);
    setModalOpen(true);
  };

  const handleSaveDocument = (values: DocumentFormValues) => {
    if (modalMode === "create") {
      const nextId =
        documents.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      const newDoc: DownloadDocument = {
        id: nextId,
        title: values.title,
        description: values.description,
        category: values.category,
        status: values.status,
        fileName: values.fileName,
        size: values.size,
        fileUrl: "#",
        updatedAt: getTodayDateString(),
        popularity: 50,
      };
      setDocuments((prev) => [newDoc, ...prev]);
      showToast(`"${newDoc.title}" ditambahkan.`);
    } else if (editingDoc) {
      setDocuments((prev) =>
        prev.map((item) =>
          item.id === editingDoc.id
            ? {
                ...item,
                title: values.title,
                description: values.description,
                category: values.category,
                status: values.status,
                fileName: values.fileName,
                size: values.size,
                updatedAt: getTodayDateString(),
              }
            : item,
        ),
      );
      showToast(`"${values.title}" diperbarui.`);
    }

    setModalOpen(false);
    setEditingDoc(null);
  };

  const handleToggleStatus = (doc: DownloadDocument) => {
    const nextStatus: DocumentStatus =
      doc.status === "Aktif" ? "Draft" : "Aktif";
    setDocuments((prev) =>
      prev.map((item) =>
        item.id === doc.id
          ? { ...item, status: nextStatus, updatedAt: getTodayDateString() }
          : item,
      ),
    );
    showToast(`Status diubah ke ${nextStatus}.`);
  };

  const handleConfirmDelete = () => {
    if (!deletingDoc) return;
    const deletedTitle = deletingDoc.title;
    setDocuments((prev) => prev.filter((item) => item.id !== deletingDoc.id));
    setDeletingDoc(null);
    showToast(`"${deletedTitle}" dihapus.`);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-950/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-800/70">
            Layanan Download
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Surat &amp; Dokumen
          </h1>
          <p className="mt-1.5 text-sm font-medium text-slate-800/80">
            {documents.length} total dokumen · {activeCount} aktif ·{" "}
            {draftCount} draft
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex h-10 w-fit cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Surat</span>
        </button>
      </div>

      {/* Filter Strip & Controls */}
      <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <FilterPills
          options={categoryOptions}
          value={activeCategory}
          onChange={setActiveCategory}
          variant="pill"
          size="md"
          ariaLabel="Filter kategori surat"
        />

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari surat..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 shadow-xs outline-none transition placeholder:text-slate-400 focus:border-slate-950 sm:w-56"
            />
          </div>

          <Select
            value={sortBy}
            onChange={setSortBy}
            options={SORT_OPTIONS}
            ariaLabel="Urutkan surat"
            align="right"
            className="sm:min-w-[150px]"
          />
        </div>
      </div>

      {/* Document Table */}
      <SuratTable
        documents={filteredDocuments}
        transitionKey={`${activeCategory}-${sortBy}-${query.trim()}`}
        onDetail={setDetailDoc}
        onEdit={openEditModal}
        onDelete={setDeletingDoc}
        onToggleStatus={handleToggleStatus}
        onCreate={openCreateModal}
      />

      {/* Create / Edit Modal */}
      <DocumentFormModal
        key={`${modalMode}-${editingDoc?.id ?? "new"}-${modalOpen ? "open" : "closed"}`}
        isOpen={modalOpen}
        mode={modalMode}
        initialData={editingDoc}
        onClose={() => {
          setModalOpen(false);
          setEditingDoc(null);
        }}
        onSubmit={handleSaveDocument}
      />

      {/* Detail Modal */}
      <SuratDetailModal
        document={detailDoc}
        onClose={() => setDetailDoc(null)}
        onEdit={openEditModal}
      />

      {/* Delete Confirmation */}
      <FormModal
        isOpen={Boolean(deletingDoc)}
        onClose={() => setDeletingDoc(null)}
        title="Hapus Surat?"
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeletingDoc(null)}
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
        {deletingDoc && (
          <p className="text-sm text-slate-600">
            Hapus{" "}
            <span className="font-bold text-slate-950">
              &ldquo;{deletingDoc.title}&rdquo;
            </span>{" "}
            dari daftar surat?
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
