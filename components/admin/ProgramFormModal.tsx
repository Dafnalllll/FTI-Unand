"use client";

import { useState } from "react";
import { Award, Briefcase } from "lucide-react";
import FilterPills from "@/components/ui/FilterPills";
import FormModal from "@/components/ui/FormModal";
import Select from "@/components/ui/Select";
import {
  BEASISWA_CATEGORIES,
  MAGANG_CATEGORIES,
  type ProgramCategory,
  type ProgramItem,
  type ProgramStatus,
  type ProgramType,
} from "@/data/program";

export interface ProgramFormValues {
  type: ProgramType;
  title: string;
  category: ProgramCategory;
  provider: string;
  description: string;
  coverage: string;
  target: string;
  deadline: string;
  quota: string;
  status: ProgramStatus;
}

interface ProgramFormModalProps {
  isOpen: boolean;
  mode: "create" | "edit";
  defaultType?: ProgramType;
  initialData?: ProgramItem | null;
  onClose: () => void;
  onSubmit: (values: ProgramFormValues) => void;
}

const TYPE_OPTIONS = [
  { value: "beasiswa" as ProgramType, label: "Beasiswa", icon: Award },
  { value: "magang" as ProgramType, label: "Magang & MBKM", icon: Briefcase },
];

const STATUS_OPTIONS: readonly { value: ProgramStatus; label: string }[] = [
  { value: "Aktif", label: "Aktif" },
  { value: "Draft", label: "Draft" },
];

const FORM_ID = "admin-program-form";

function getInitialValues(
  mode: "create" | "edit",
  defaultType: ProgramType,
  initialData?: ProgramItem | null,
): ProgramFormValues {
  if (mode === "edit" && initialData) {
    return {
      type: initialData.type,
      title: initialData.title,
      category: initialData.category,
      provider: initialData.provider,
      description: initialData.description,
      coverage: initialData.coverage,
      target: initialData.target,
      deadline: initialData.deadline,
      quota: initialData.quota,
      status: initialData.status,
    };
  }

  return {
    type: defaultType,
    title: "",
    category:
      defaultType === "beasiswa"
        ? BEASISWA_CATEGORIES[0]
        : MAGANG_CATEGORIES[0],
    provider: "",
    description: "",
    coverage: "",
    target: "",
    deadline: "",
    quota: "",
    status: "Aktif",
  };
}

export default function ProgramFormModal({
  isOpen,
  mode,
  defaultType = "beasiswa",
  initialData,
  onClose,
  onSubmit,
}: ProgramFormModalProps) {
  const [values, setValues] = useState<ProgramFormValues>(() =>
    getInitialValues(mode, defaultType, initialData),
  );
  const [error, setError] = useState<string | null>(null);

  const isBeasiswa = values.type === "beasiswa";

  const categoryOptions = (
    isBeasiswa ? BEASISWA_CATEGORIES : MAGANG_CATEGORIES
  ).map((category) => ({
    value: category as ProgramCategory,
    label: category,
  }));

  const handleTypeChange = (nextType: ProgramType) => {
    if (nextType === values.type) return;
    setValues((prev) => ({
      ...prev,
      type: nextType,
      category:
        nextType === "beasiswa"
          ? BEASISWA_CATEGORIES[0]
          : MAGANG_CATEGORIES[0],
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!values.title.trim()) {
      setError("Judul program wajib diisi.");
      return;
    }
    if (!values.provider.trim()) {
      setError(
        isBeasiswa
          ? "Pemberi beasiswa wajib diisi."
          : "Mitra / penyelenggara magang wajib diisi.",
      );
      return;
    }
    if (!values.description.trim()) {
      setError("Deskripsi singkat wajib diisi.");
      return;
    }

    onSubmit({
      ...values,
      title: values.title.trim(),
      provider: values.provider.trim(),
      description: values.description.trim(),
      coverage: values.coverage.trim() || "-",
      target: values.target.trim() || "Mahasiswa Aktif FTI Unand",
      deadline: values.deadline.trim() || "Fleksibel",
      quota: values.quota.trim() || "Sesuai ketentuan",
    });
  };

  return (
    <FormModal
      isOpen={isOpen}
      onClose={onClose}
      badge="Program FTI"
      title={
        mode === "create"
          ? "Tambah Program"
          : `Edit ${isBeasiswa ? "Beasiswa" : "Magang"}`
      }
      subtitle={
        <>
          Terhubung ke halaman{" "}
          <span className="font-bold text-slate-700">
            /program/{values.type}
          </span>
        </>
      }
      size="lg"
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
            {mode === "create" ? "Simpan Program" : "Simpan Perubahan"}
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

        {/* Program Type & Status */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-1.5 block text-xs font-bold text-slate-700">
              Jenis Program
            </span>
            <FilterPills
              options={TYPE_OPTIONS}
              value={values.type}
              onChange={handleTypeChange}
              variant="pill"
              size="md"
              ariaLabel="Jenis program"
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
              ariaLabel="Status program"
            />
          </div>
        </div>

        {/* Title & Category */}
        <div className="grid gap-4 sm:grid-cols-[1.35fr_1fr]">
          <div>
            <label
              htmlFor="prog-title"
              className="mb-1.5 block text-xs font-bold text-slate-700"
            >
              {isBeasiswa ? "Nama Beasiswa" : "Nama Program Magang"}
            </label>
            <input
              id="prog-title"
              type="text"
              value={values.title}
              onChange={(event) => {
                setError(null);
                setValues((prev) => ({
                  ...prev,
                  title: event.target.value,
                }));
              }}
              placeholder={
                isBeasiswa
                  ? "Contoh: Beasiswa Generasi Baru Indonesia (GenBI)"
                  : "Contoh: Magang & Studi Independen Bersertifikat (MSIB)"
              }
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">
              Kategori
            </label>
            <Select
              value={values.category}
              onChange={(category) =>
                setValues((prev) => ({ ...prev, category }))
              }
              options={categoryOptions}
              ariaLabel="Kategori program"
            />
          </div>
        </div>

        {/* Provider */}
        <div>
          <label
            htmlFor="prog-provider"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            {isBeasiswa ? "Pemberi Beasiswa" : "Mitra / Penyelenggara"}
          </label>
          <input
            id="prog-provider"
            type="text"
            value={values.provider}
            onChange={(event) => {
              setError(null);
              setValues((prev) => ({
                ...prev,
                provider: event.target.value,
              }));
            }}
            placeholder={
              isBeasiswa
                ? "Contoh: Kemendikbudristek RI / Bank Indonesia"
                : "Contoh: Mitra Korporasi (Telkom, Bank Mandiri, GoTo)"
            }
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
          />
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="prog-desc"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Deskripsi Singkat
          </label>
          <textarea
            id="prog-desc"
            rows={3}
            value={values.description}
            onChange={(event) => {
              setError(null);
              setValues((prev) => ({
                ...prev,
                description: event.target.value,
              }));
            }}
            placeholder={
              isBeasiswa
                ? "Jelaskan manfaat dan gambaran umum beasiswa..."
                : "Jelaskan mekanisme, fokus proyek, dan manfaat magang..."
            }
            className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
          />
        </div>

        {/* Coverage & Target */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="prog-coverage"
              className="mb-1.5 block text-xs font-bold text-slate-700"
            >
              {isBeasiswa ? "Cakupan / Manfaat" : "Konversi SKS / Fasilitas"}
            </label>
            <input
              id="prog-coverage"
              type="text"
              value={values.coverage}
              onChange={(event) =>
                setValues((prev) => ({
                  ...prev,
                  coverage: event.target.value,
                }))
              }
              placeholder={
                isBeasiswa
                  ? "Contoh: 100% UKT + Biaya Hidup"
                  : "Contoh: Konversi hingga 20 SKS + Uang Saku"
              }
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
            />
          </div>

          <div>
            <label
              htmlFor="prog-target"
              className="mb-1.5 block text-xs font-bold text-slate-700"
            >
              Target Mahasiswa
            </label>
            <input
              id="prog-target"
              type="text"
              value={values.target}
              onChange={(event) =>
                setValues((prev) => ({
                  ...prev,
                  target: event.target.value,
                }))
              }
              placeholder="Contoh: Mahasiswa Aktif Semester 5 - 7"
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
            />
          </div>
        </div>

        {/* Deadline & Quota */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="prog-deadline"
              className="mb-1.5 block text-xs font-bold text-slate-700"
            >
              {isBeasiswa ? "Deadline Pendaftaran" : "Jadwal / Periode"}
            </label>
            <input
              id="prog-deadline"
              type="text"
              value={values.deadline}
              onChange={(event) =>
                setValues((prev) => ({
                  ...prev,
                  deadline: event.target.value,
                }))
              }
              placeholder={
                isBeasiswa
                  ? "Contoh: 31 Juli setiap tahun"
                  : "Contoh: Periode Semester Genap / Ganjil"
              }
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
            />
          </div>

          <div>
            <label
              htmlFor="prog-quota"
              className="mb-1.5 block text-xs font-bold text-slate-700"
            >
              Kuota
            </label>
            <input
              id="prog-quota"
              type="text"
              value={values.quota}
              onChange={(event) =>
                setValues((prev) => ({
                  ...prev,
                  quota: event.target.value,
                }))
              }
              placeholder="Contoh: 50 Mahasiswa Terpilih"
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950"
            />
          </div>
        </div>
      </form>
    </FormModal>
  );
}
