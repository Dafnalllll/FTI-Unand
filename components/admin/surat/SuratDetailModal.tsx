"use client";

import Link from "next/link";
import { ArrowUpRight, FileText, Pencil } from "lucide-react";
import FormModal from "@/components/ui/FormModal";
import type { DownloadDocument } from "@/data/download";

interface SuratDetailModalProps {
  document: DownloadDocument | null;
  onClose: () => void;
  onEdit: (doc: DownloadDocument) => void;
}

export default function SuratDetailModal({
  document: detailDoc,
  onClose,
  onEdit,
}: SuratDetailModalProps) {
  return (
    <FormModal
      isOpen={Boolean(detailDoc)}
      onClose={onClose}
      badge="Detail Surat"
      title={detailDoc?.title ?? ""}
      subtitle={detailDoc?.fileName}
      size="md"
      footer={
        detailDoc && (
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
                const target = detailDoc;
                onClose();
                onEdit(target);
              }}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-slate-950 px-5 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit Surat</span>
            </button>
          </>
        )
      }
    >
      {detailDoc && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-700">
              {detailDoc.category}
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
                detailDoc.status === "Aktif"
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-300 bg-white text-slate-600"
              }`}
            >
              {detailDoc.status}
            </span>
            <span className="ml-auto text-xs font-medium text-slate-400">
              Diperbarui {detailDoc.updatedAt}
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
              Deskripsi
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {detailDoc.description}
            </p>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <FileText className="h-5 w-5 shrink-0 text-red-600" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {detailDoc.fileName}
                </p>
                <p className="text-xs text-slate-500">
                  PDF · {detailDoc.size}
                </p>
              </div>
            </div>
            <Link
              href="/layanan/download"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-slate-950 underline underline-offset-4"
            >
              <span>/layanan/download</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </FormModal>
  );
}
