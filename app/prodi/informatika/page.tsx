"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Braces,
  Code2,
  Database,
  SearchCode,
} from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { useLanguage } from "@/lib/i18n";

const areas = [
  {
    number: "01",
    title: "Rekayasa perangkat lunak",
    description:
      "Mempelajari proses merancang, membangun, menguji, dan memelihara perangkat lunak untuk menyelesaikan masalah.",
    Icon: Code2,
    tone: "text-amber-900",
  },
  {
    number: "02",
    title: "Sains data",
    description:
      "Mengolah data dengan komputasi dan metode analisis untuk menemukan pola serta menghasilkan wawasan.",
    Icon: Database,
    tone: "text-blue-900",
  },
  {
    number: "03",
    title: "Kecerdasan buatan",
    description:
      "Mengenal pendekatan komputasi yang membantu sistem mengenali pola, belajar dari data, dan mendukung keputusan.",
    Icon: BrainCircuit,
    tone: "text-violet-900",
  },
];

const examples = [
  { label: "Aplikasi dan layanan digital", Icon: Braces },
  { label: "Analisis data", Icon: SearchCode },
  { label: "Sistem cerdas", Icon: BrainCircuit },
];

export default function InformatikaPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen overflow-hidden bg-transparent text-slate-950">
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(245,158,11,0.14),transparent_38%),radial-gradient(ellipse_at_12%_85%,rgba(99,102,241,0.12),transparent_36%)]" />
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-34 lg:px-10">
            <Breadcrumb
              items={[
                { label: "Program Studi", href: "/prodi" },
                { label: "Informatika" },
              ]}
            />

          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.2em] text-amber-950">
                <span className="h-2 w-2 rounded-full bg-amber-700" />
                {t("Program Studi")}
              </div>
              <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                {t("Informatika")}
                <span className="mt-2 block bg-linear-to-r from-amber-800 via-orange-800 to-violet-800 bg-clip-text text-3xl sm:text-5xl lg:text-6xl">
                  {t("Ilmu komputasi untuk masa depan")}
                </span>
              </h1>
              <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-slate-800 sm:text-xl">
                {t("Mendalami komputasi dan pemrograman untuk merancang solusi digital, memahami data, dan mengeksplorasi kecerdasan buatan.")}
              </p>
              <a
                href="#bidang-belajar"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-600/40 px-5 py-3 text-sm font-bold text-slate-950 transition hover:border-amber-800 hover:text-amber-950 sm:text-base"
              >
                {t("Jelajahi bidang belajar")} <ArrowRight size={17} />
              </a>
            </div>

            <div className="relative hidden aspect-square max-h-85 items-center justify-center lg:col-span-4 lg:flex">
              <div className="absolute inset-4 rounded-full border border-amber-900/15" />
              <div className="absolute inset-12 rounded-full border border-dashed border-violet-900/20" />
              <div className="absolute inset-20 rounded-full bg-amber-500/10 blur-2xl" />
              <div className="relative flex h-36 w-36 items-center justify-center rounded-4xl border border-amber-900/20 text-amber-950 shadow-[0_20px_70px_rgba(217,119,6,0.14)]">
                <Code2 size={72} strokeWidth={1.25} />
              </div>
              <span className="absolute right-8 top-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-500/20 text-violet-900">
                <BrainCircuit size={22} />
              </span>
              <span className="absolute bottom-7 left-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-500/20 text-blue-900">
                <Database size={22} />
              </span>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-600/20 pt-5 text-sm font-semibold text-slate-700 sm:mt-20 sm:text-base">
            <span className="font-mono font-bold text-amber-950">03 / 03</span>
            <span>{t("Fakultas Teknologi Informasi")}</span>
            <span className="hidden h-px w-12 bg-slate-500/30 sm:block" />
            <span>{t("Universitas Andalas")}</span>
          </div>
        </div>
      </section>

      <section id="bidang-belajar" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-amber-950">{t("Apa yang dipelajari")}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {t("Memahami komputasi, membangun solusi")}
          </h2>
          <p className="mt-4 text-base font-medium leading-7 text-slate-800 sm:text-lg">
            {t("Informatika memadukan dasar ilmu komputer dengan praktik pengembangan teknologi. Beberapa bidang yang dapat dieksplorasi antara lain:")}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {areas.map(({ Icon, ...area }) => (
            <article key={area.number} className="rounded-3xl border border-slate-600/20 p-6 transition hover:border-amber-900/40 hover:shadow-lg sm:p-7">
              <div className="flex items-center justify-between">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-current/15 ${area.tone}`}>
                  <Icon size={24} />
                </span>
                <span className="font-mono text-sm font-bold text-slate-500">{area.number}</span>
              </div>
              <h3 className="mt-7 text-xl font-extrabold text-slate-950">{t(area.title)}</h3>
              <p className="mt-3 text-base font-medium leading-7 text-slate-800">{t(area.description)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10">
        <div className="rounded-3xl border border-slate-600/20 p-6 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-amber-950">{t("Dari ide menjadi teknologi")}</p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                {t("Komputasi membuka banyak kemungkinan")}
              </h2>
              <p className="mt-4 text-base font-medium leading-7 text-slate-800">
                {t("Pemahaman algoritma, perangkat lunak, dan data dapat digunakan untuk mengeksplorasi beragam tantangan di bidang teknologi.")}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              {examples.map(({ Icon, label }) => (
                <div key={label} className="flex min-h-28 flex-col justify-between rounded-2xl border border-slate-600/20 p-4">
                  <Icon size={23} className="text-amber-950" />
                  <span className="mt-5 text-sm font-bold text-slate-900">{t(label)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10">
        <div className="flex flex-col gap-4 border-t border-slate-600/20 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-700">{t("Jelajahi program studi lainnya")}</p>
            <p className="mt-1 text-xl font-extrabold text-slate-950">{t("Temukan fokus yang paling sesuai untukmu.")}</p>
          </div>
          <Link href="/prodi" className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-600/40 px-5 py-3 text-sm font-bold text-slate-950 transition hover:border-amber-800 hover:text-amber-950">
            {t("Kembali ke overview")} <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
