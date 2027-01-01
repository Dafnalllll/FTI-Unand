"use client";

import { Eye, FileText, Pencil, Plus, Trash2 } from "lucide-react";
import { FilterTransition } from "@/components/ui/FilterPills";
import type { DownloadDocument } from "@/data/download";

interface SuratTableProps {
  documents: DownloadDocument[];
  transitionKey: string;
  onDetail: (doc: DownloadDocument) => void;
  onEdit: (doc: DownloadDocument) => void;
  onDelete: (doc: DownloadDocument) => void;
  onToggleStatus: (doc: DownloadDocument) => void;
  onCreate: () => void;
}

export default function SuratTable({
  documents,
  transitionKey,
  onDetail,
  onEdit,
  onDelete,
  onToggleStatus,
  onCreate,
}: SuratTableProps) {
  return (
    <div className="mt-6 overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <FilterTransition transitionKey={transitionKey}>
        {documents.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-sm font-bold text-slate-800">
              Dokumen tidak ditemukan.
            </p>
            <button
              type="button"
              onClick={onCreate}
              className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              <span>Tambah Surat</span>
            </button>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
                    <th className="px-5 py-3.5">Judul Surat</th>
                    <th className="px-4 py-3.5">Kategori</th>
                    <th className="px-4 py-3.5">Berkas</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Tanggal</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {documents.map((doc) => (
                    <tr
                      key={doc.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="max-w-md px-5 py-4">
                        <button
                          type="button"
                          onClick={() => onDetail(doc)}
                          className="cursor-pointer text-left text-sm font-bold text-slate-950 transition hover:underline"
                        >
                          {doc.title}
                        </button>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                          {doc.description}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                          {doc.category}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                          <FileText className="h-3.5 w-3.5 shrink-0 text-red-600" />
                          <span>PDF · {doc.size}</span>
                        </span>
                        <p className="mt-0.5 max-w-[170px] truncate text-[11px] text-slate-400">
                          {doc.fileName}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(doc)}
                          title="Klik untuk ubah status"
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                            doc.status === "Aktif"
                              ? "border-slate-950 bg-slate-950 text-white hover:bg-slate-800"
                              : "border-slate-300 bg-white text-slate-600 hover:border-slate-950 hover:text-slate-950"
                          }`}
                        >
                          {doc.status}
                        </button>
                      </td>

                      <td className="px-4 py-4 text-xs font-medium text-slate-500">
                        {doc.updatedAt}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onDetail(doc)}
                            aria-label={`Detail ${doc.title}`}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Detail</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onEdit(doc)}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-bold text-slate-800 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(doc)}
                            aria-label={`Hapus ${doc.title}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile List */}
            <div className="divide-y divide-slate-100 md:hidden">
              {documents.map((doc) => (
                <div key={doc.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-950">
                        {doc.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {doc.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleStatus(doc)}
                      className={`shrink-0 cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        doc.status === "Aktif"
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-300 bg-white text-slate-600"
                      }`}
                    >
                      {doc.status}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-bold text-slate-700">
                      {doc.category}
                    </span>
                    <span className="font-semibold">PDF · {doc.size}</span>
                    <span>· {doc.updatedAt}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onDetail(doc)}
                      className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Detail</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(doc)}
                      className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-800 transition hover:bg-slate-950 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(doc)}
                      aria-label={`Hapus ${doc.title}`}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </FilterTransition>
    </div>
  );
}
