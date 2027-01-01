"use client";

import Link from "next/link";
import { ArrowUpRight, Award, Briefcase, Pencil } from "lucide-react";
import FormModal from "@/components/ui/FormModal";
import type { ProgramItem } from "@/data/program";

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onEdit: (item: ProgramItem) => void;
}

export default function ProgramDetailModal({
  program: detailItem,
  onClose,
  onEdit,
}: ProgramDetailModalProps) {
  return (
    <FormModal
      isOpen={Boolean(detailItem)}
      onClose={onClose}
      badge={
        detailItem
          ? `Detail ${detailItem.type === "beasiswa" ? "Beasiswa" : "Magang"}`
          : undefined
      }
      title={detailItem?.title ?? ""}
      subtitle={detailItem?.provider}
      size="lg"
      footer={
        detailItem && (
          <>
            <button
              type="button"
              onClick={onClose}
              className="h-10 cursor-pointer rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 transition hover:border-slate-400"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => {
                const target = detailItem;
                onClose();
                onEdit(target);
              }}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-slate-950 px-5 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit Program</span>
            </button>
          </>
        )
      }
    >
      {detailItem && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {detailItem.type === "beasiswa" ? (
                <Award className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Briefcase className="h-3.5 w-3.5 text-amber-400" />
              )}
              {detailItem.type === "beasiswa" ? "Beasiswa" : "Magang & MBKM"}
            </span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-700">
              {detailItem.category}
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
                detailItem.status === "Aktif"
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-300 bg-white text-slate-600"
              }`}
            >
              {detailItem.status}
            </span>
            <span className="ml-auto text-xs font-medium text-slate-400">
              Diperbarui {detailItem.updatedAt}
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
              Deskripsi
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {detailItem.description}
            </p>
          </div>

          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-3.5">
              <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
                {detailItem.type === "beasiswa"
                  ? "Cakupan / Manfaat"
                  : "Konversi SKS / Fasilitas"}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {detailItem.coverage}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5">
              <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
                Target Mahasiswa
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {detailItem.target}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5">
              <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
                {detailItem.type === "beasiswa"
                  ? "Deadline Pendaftaran"
                  : "Jadwal / Periode"}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {detailItem.deadline}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5">
              <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
                Kuota
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {detailItem.quota}
              </dd>
            </div>
          </dl>

          <div className="flex items-center justify-between rounded-xl border border-dashed border-slate-300 px-4 py-3 text-xs">
            <span className="font-medium text-slate-500">
              Halaman publik terkait
            </span>
            <Link
              href={`/program/${detailItem.type}`}
              className="inline-flex items-center gap-1 font-bold text-slate-950 underline underline-offset-4"
            >
              <span>/program/{detailItem.type}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </FormModal>
  );
}
