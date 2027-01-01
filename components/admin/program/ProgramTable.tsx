"use client";

import { Award, Briefcase, Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { FilterTransition } from "@/components/ui/FilterPills";
import type { ProgramItem } from "@/data/program";

interface ProgramTableProps {
  programs: ProgramItem[];
  transitionKey: string;
  onDetail: (item: ProgramItem) => void;
  onEdit: (item: ProgramItem) => void;
  onDelete: (item: ProgramItem) => void;
  onToggleStatus: (item: ProgramItem) => void;
  onCreate: () => void;
}

export default function ProgramTable({
  programs,
  transitionKey,
  onDetail,
  onEdit,
  onDelete,
  onToggleStatus,
  onCreate,
}: ProgramTableProps) {
  return (
    <div className="mt-6 overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <FilterTransition transitionKey={transitionKey}>
        {programs.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-sm font-bold text-slate-800">
              Program tidak ditemukan.
            </p>
            <button
              type="button"
              onClick={onCreate}
              className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              <span>Tambah Program</span>
            </button>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
                    <th className="px-5 py-3.5">Program &amp; Mitra</th>
                    <th className="px-4 py-3.5">Jenis / Kategori</th>
                    <th className="px-4 py-3.5">Cakupan &amp; Target</th>
                    <th className="px-4 py-3.5">Jadwal &amp; Kuota</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {programs.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="max-w-xs px-5 py-4">
                        <button
                          type="button"
                          onClick={() => onDetail(item)}
                          className="cursor-pointer text-left text-sm font-bold text-slate-950 transition hover:underline"
                        >
                          {item.title}
                        </button>
                        <p className="mt-0.5 text-xs font-semibold text-slate-500">
                          {item.provider}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex flex-col items-start gap-1">
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-950 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                            {item.type === "beasiswa" ? (
                              <Award className="h-3 w-3 text-amber-400" />
                            ) : (
                              <Briefcase className="h-3 w-3 text-amber-400" />
                            )}
                            {item.type === "beasiswa" ? "Beasiswa" : "Magang"}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-600">
                            {item.category}
                          </span>
                        </div>
                      </td>

                      <td className="max-w-[230px] px-4 py-4">
                        <p className="line-clamp-1 text-xs font-semibold text-slate-800">
                          {item.coverage}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">
                          {item.target}
                        </p>
                      </td>

                      <td className="max-w-[190px] px-4 py-4">
                        <p className="line-clamp-1 text-xs font-semibold text-slate-800">
                          {item.deadline}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">
                          {item.quota}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(item)}
                          title="Klik untuk ubah status"
                          className={`inline-flex cursor-pointer items-center rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                            item.status === "Aktif"
                              ? "border-slate-950 bg-slate-950 text-white hover:bg-slate-800"
                              : "border-slate-300 bg-white text-slate-600 hover:border-slate-950 hover:text-slate-950"
                          }`}
                        >
                          {item.status}
                        </button>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onDetail(item)}
                            aria-label={`Detail ${item.title}`}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Detail</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onEdit(item)}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-bold text-slate-800 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(item)}
                            aria-label={`Hapus ${item.title}`}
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

            {/* Mobile Cards */}
            <div className="divide-y divide-slate-100 md:hidden">
              {programs.map((item) => (
                <div key={item.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-950 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          {item.type === "beasiswa" ? "Beasiswa" : "Magang"}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-950">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-500">
                        {item.provider}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleStatus(item)}
                      className={`shrink-0 cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        item.status === "Aktif"
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-300 bg-white text-slate-600"
                      }`}
                    >
                      {item.status}
                    </button>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600">
                    <p>
                      <span className="font-bold text-slate-800">Cakupan:</span>{" "}
                      {item.coverage}
                    </p>
                    <p>
                      <span className="font-bold text-slate-800">Jadwal:</span>{" "}
                      {item.deadline} · {item.quota}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onDetail(item)}
                      className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Detail</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-800 transition hover:bg-slate-950 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      aria-label={`Hapus ${item.title}`}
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
