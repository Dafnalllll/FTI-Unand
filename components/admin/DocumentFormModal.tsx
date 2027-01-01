"use client";

import { useRef, useState } from "react";
import { FileText, Upload } from "lucide-react";
import FilterPills from "@/components/ui/FilterPills";
import FormModal from "@/components/ui/FormModal";
import Select from "@/components/ui/Select";
import {
  DOWNLOAD_CATEGORIES,
  type DocumentStatus,
  type DownloadCategory,
  type DownloadDocument,
} from "@/data/download";

export interface DocumentFormValues {
  title: string;
  description: string;
  category: DownloadCategory;
  status: DocumentStatus;
  fileName: string;
  size: string;
}

interface DocumentFormModalProps {
  isOpen: boolean;
  mode: "create" | "edit";
  initialData?: DownloadDocument | null;
  onClose: () => void;
  onSubmit: (values: DocumentFormValues) => void;
}

const CATEGORY_OPTIONS = DOWNLOAD_CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

const STATUS_OPTIONS: readonly { value: DocumentStatus; label: string }[] = [
  { value: "Aktif", label: "Aktif" },
  { value: "Draft", label: "Draft" },
];

const FORM_ID = "admin-document-form";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getInitialValues(
  mode: "create" | "edit",
  initialData?: DownloadDocument | null,
): DocumentFormValues {
  if (mode === "edit" && initialData) {
    return {
      title: initialData.title,
      description: initialData.description,
      category: initialData.category,
      status: initialData.status,
      fileName: initialData.fileName,
      size: initialData.size,
    };
  }

  return {
    title: "",
    description: "",
    category: "Akademik",
    status: "Aktif",
    fileName: "",
    size: "",
  };
}

export default function DocumentFormModal({
  isOpen,
  mode,
  initialData,
  onClose,
  onSubmit,
}: DocumentFormModalProps) {
  const [values, setValues] = useState<DocumentFormValues>(() =>
    getInitialValues(mode, initialData),
  );
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilePick = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setValues((prev) => ({
      ...prev,
      fileName: file.name,
      size: formatFileSize(file.size),
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = values.title.trim();
    const trimmedDesc = values.description.trim();

    if (!trimmedTitle) {
      setError("Judul surat wajib diisi.");
      return;
    }
    if (!trimmedDesc) {
      setError("Deskripsi singkat wajib diisi.");
      return;
    }

    onSubmit({
      ...values,
      title: trimmedTitle,
      description: trimmedDesc,
      fileName:
        values.fileName.trim() ||
        `${trimmedTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`,
      size: values.size || "250 KB",
    });
  };

  return (
    <FormModal
      isOpen={isOpen}
      onClose={onClose}
      badge="Layanan Download"
      title={mode === "create" ? "Tambah Surat" : "Edit Surat"}
      subtitle="Terhubung ke halaman /layanan/download"
      size="md"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="h-10 cursor-pointer rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 transition hover:border-slate-400"
          >
            Batal
          </button>
          <button
            type="submit"
            form={FORM_ID}
            className="h-10 cursor-pointer rounded-full bg-slate-950 px-5 text-xs font-bold text-white transition hover:bg-slate-800"
          >
            {mode === "create" ? "Simpan Surat" : "Simpan Perubahan"}
          </button>
        </>
      }
    >
      <form id={FORM_ID} onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
            {error}
          </p>
        )}

        <div>
          <label
            htmlFor="doc-title"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Judul Surat
          </label>
          <input
            id="doc-title"
            type="text"
            value={values.title}
            onChange={(event) => {
              setError(null);
              setValues((prev) => ({
                ...prev,
                title: event.target.value,
              }));
            }}
            placeholder="Contoh: Surat Keterangan Aktif Kuliah"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">
              Kategori
            </label>
            <Select
              value={values.category}
              onChange={(category) =>
                setValues((prev) => ({ ...prev, category }))
              }
              options={CATEGORY_OPTIONS}
              ariaLabel="Kategori dokumen"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-bold text-slate-700">
              Status
            </span>
            <FilterPills
              options={STATUS_OPTIONS}
              value={values.status}
              onChange={(status) => setValues((prev) => ({ ...prev, status }))}
              variant="pill"
              size="md"
              ariaLabel="Status dokumen"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="doc-desc"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Deskripsi Singkat
          </label>
          <textarea
            id="doc-desc"
            rows={3}
            value={values.description}
            onChange={(event) => {
              setError(null);
              setValues((prev) => ({
                ...prev,
                description: event.target.value,
              }));
            }}
            placeholder="Keterangan singkat yang tampil di kartu halaman Download..."
            className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-bold text-slate-700">
            File PDF
          </span>
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragging(false);
              handleFilePick(event.dataTransfer.files[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-3.5 transition ${
              isDragging
                ? "border-slate-950 bg-slate-100"
                : "border-slate-300 bg-slate-50/70 hover:border-slate-500"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(event) => handleFilePick(event.target.files?.[0])}
            />
            <div className="flex min-w-0 items-center gap-3">
              <FileText className="h-5 w-5 shrink-0 text-red-600" />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900">
                  {values.fileName || "Pilih atau seret file PDF"}
                </p>
                <p className="text-[11px] text-slate-500">
                  {values.fileName
                    ? `PDF · ${values.size || "250 KB"}`
                    : "Format .pdf"}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700">
              <Upload className="h-3.5 w-3.5" />
              {values.fileName ? "Ganti" : "Pilih"}
            </span>
          </div>
        </div>
      </form>
    </FormModal>
  );
}
