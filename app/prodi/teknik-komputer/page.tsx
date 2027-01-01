"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Cpu,
  Network,
  Radio,
  Wifi,
} from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { useLanguage } from "@/lib/i18n";

const areas = [
  {
    number: "01",
    title: "Teknik komputer",
    description:
      "Mengenal cara perangkat keras, arsitektur komputer, dan perangkat lunak tingkat rendah bekerja bersama.",
    Icon: Cpu,
    tone: "text-green-800",
  },
  {
    number: "02",
    title: "Jaringan dan komunikasi",
    description:
      "Memahami bagaimana perangkat saling terhubung, bertukar data, dan membentuk jaringan yang andal.",
    Icon: Network,
    tone: "text-blue-800",
  },
  {
    number: "03",
    title: "Sistem tertanam dan IoT",
    description:
      "Merancang perangkat komputasi yang berinteraksi dengan sensor, lingkungan, dan kebutuhan nyata.",
    Icon: Radio,
    tone: "text-violet-800",
  },
];

const examples = [
  { label: "Perangkat cerdas", Icon: Boxes },
  { label: "Jaringan terhubung", Icon: Wifi },
  { label: "Otomasi dan kendali", Icon: Radio },
];

export default function TeknikKomputerPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen overflow-hidden bg-transparent text-slate-950">
      <section className="relative isolate overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-34 lg:px-10">
          <Breadcrumb
            items={[
              { label: "Program Studi", href: "/prodi" },
              { label: "Teknik Komputer" },
            ]}
          />

          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                {t("Teknik")}
                <span className="block bg-gray-600 bg-clip-text text-transparent">
                  {t("Komputer")}
                </span>
              </h1>
              <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-slate-800 sm:text-xl">
                {t(
                  "Menyatukan perangkat keras, perangkat lunak, dan jaringan untuk membangun sistem komputasi yang dapat berinteraksi dengan dunia nyata.",
                )}
              </p>
              <a
                href="#bidang-belajar"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-600/40 px-5 py-3 text-sm font-bold text-slate-950 transition hover:border-gray-700 hover:text-gray-900 sm:text-base"
              >
                {t("Jelajahi bidang belajar")} <ArrowRight size={17} />
              </a>
            </div>

            <div className="relative hidden aspect-square max-h-85 items-center justify-center lg:col-span-4 lg:flex">
              <div className="absolute inset-4 rounded-full border border-cyan-900/15" />
              <div className="absolute inset-12 rounded-full border border-dashed border-blue-900/20" />
              <div className="relative flex h-36 w-36 items-center justify-center  text-green-700 ">
                <Cpu size={72} strokeWidth={1.25} />
              </div>
              <span className="absolute right-8 top-8 flex h-12 w-12 items-center justify-center  text-blue-900">
                <Wifi size={32} />
              </span>
              <span className="absolute bottom-7 left-7 flex h-12 w-12 items-center justify-center  text-violet-900">
                <Radio size={32} />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="bidang-belajar"
        className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-44 lg:px-10"
      >
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-gray-900">
            {t("Apa yang dipelajari")}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-700 sm:text-4xl">
            {t("Memahami komputasi dari perangkat hingga koneksi")}
          </h2>
          <p className="mt-4 text-base font-medium leading-7 text-slate-800 sm:text-lg">
            {t(
              "Bidang Teknik Komputer menjembatani komputasi dengan perangkat fisik. Berikut beberapa area yang menjadi bagian dari bidang ini.",
            )}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {areas.map(({ Icon, ...area }) => (
            <article
              key={area.number}
              className="rounded-3xl  cursor-pointer p-6 transition hover:border-cyan-900/40 hover:shadow-lg sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center  ${area.tone}`}
                >
                  <Icon size={24} />
                </span>
                <span className="font-mono text-sm font-bold text-gray-700">
                  {area.number}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-extrabold text-slate-950">
                {t(area.title)}
              </h3>
              <p className="mt-3 text-base font-medium leading-7 text-slate-800">
                {t(area.description)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10">
        <div className="rounded-3xl border border-slate-600/20 p-6 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-gray-900">
                {t("Dari konsep ke penerapan")}
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-gray-700 sm:text-3xl">
                {t("Sistem komputer hadir di sekitar kita")}
              </h2>
              <p className="mt-4 text-base font-medium leading-7 text-slate-800">
                {t(
                  "Pengetahuan tentang komputasi dan perangkat membuka ruang untuk mengeksplorasi berbagai teknologi yang terhubung dengan kebutuhan sehari-hari.",
                )}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              {examples.map(({ Icon, label }) => (
                <div
                  key={label}
                  className="flex min-h-28 flex-col justify-between rounded-2xl border border-slate-600/20 p-4"
                >
                  <Icon size={23} className="text-cyan-900" />
                  <span className="mt-5 text-sm font-bold text-slate-900">
                    {t(label)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10">
        <div className="flex flex-col gap-4 border-t border-slate-600/20 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-700">
              {t("Jelajahi program studi lainnya")}
            </p>
            <p className="mt-1 text-xl font-extrabold text-slate-950">
              {t("Temukan fokus yang paling sesuai untukmu.")}
            </p>
          </div>
          <Link
            href="/prodi"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-600/40 px-5 py-3 text-sm font-bold text-slate-950 transition hover:border-cyan-800 hover:text-cyan-900"
          >
            {t("Kembali ke overview")} <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
