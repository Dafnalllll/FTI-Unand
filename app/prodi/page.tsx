"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Code2, Cpu, Database } from "lucide-react";
import { useLanguage } from "@/lib/i18n";


const programs = [
  {
    number: "01",
    name: "Teknik Komputer",
    shortName: "TEKNIK KOMPUTER",
    description:
      "Mempelajari hubungan perangkat keras dan perangkat lunak untuk membangun sistem komputer yang terhubung dan cerdas.",
    focus: ["Sistem tertanam", "Jaringan komputer", "Internet of Things"],
    href: "/prodi/teknik-komputer",
    Icon: Cpu,
    iconClassName: "text-emerald-700",
  },
  {
    number: "02",
    name: "Sistem Informasi",
    shortName: "SISTEM INFORMASI",
    description:
      "Menghubungkan teknologi dan kebutuhan organisasi melalui perancangan sistem informasi dan pengelolaan data.",
    focus: ["Analisis proses bisnis", "Sistem informasi", "Data dan keputusan"],
    href: "/prodi/sistem-informasi",
    Icon: Database,
    iconClassName: "text-orange-700",
  },
  {
    number: "03",
    name: "Informatika",
    shortName: "INFORMATIKA",
    description:
      "Mendalami komputasi dan rekayasa perangkat lunak untuk merancang solusi digital, termasuk kecerdasan buatan.",
    focus: [
      "Rekayasa perangkat lunak",
      "Sains data",
      "Artificial Intelligence",
    ],
    href: "/prodi/informatika",
    Icon: Code2,
    iconClassName: "text-blue-700",
  },
];

export default function ProdiPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen overflow-hidden bg-transparent">
      <section className="relative isolate overflow-hidden text-slate-900">

        <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-50 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-4">
            <div className="max-w-3xl lg:col-span-7">
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                {t("Teknologi punya banyak jalan.")}
                <span className="mt-2 block bg-gray-700 bg-clip-text text-transparent">
                  {t("Temukan jalanmu.")}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base font-medium leading-7 text-slate-800 sm:text-xl sm:leading-8">
                {t("Tiga program studi, tiga sudut pandang untuk menjawab tantangan teknologi informasi. Kenali fokusnya dan pilih bidang yang paling sesuai dengan rasa ingin tahumu.")}
              </p>
              <a
                href="#pilih-prodi"
                className="mt-9 inline-flex items-center gap-2 rounded-full border border-gray-600/50 px-5 py-3 text-sm font-bold text-gray-950 transition hover:border-gray-800 hover:text-gray-900 sm:text-base"
              >
                {t("Jelajahi program studi")}
                <ArrowDown size={16} />
              </a>
            </div>

            <div
              aria-label={t("Animasi tiga program studi FTI")}
              className="relative hidden aspect-square w-full max-w-150 place-self-center lg:col-span-5 lg:flex lg:items-center lg:justify-center"
            >
              <div className="absolute inset-[10%] rounded-full border-2 border-slate-500/20" />
              <div className="absolute inset-[22%] rounded-full border-2 border-dashed border-slate-500/30" />

              <div className="relative z-10 flex h-40 w-40 items-center justify-center rounded-full border border-slate-500/25 ">
                <Image
                  src="/icons/Logo FTI 2.webp"
                  alt="Logo FTI Universitas Andalas"
                  width={112}
                  height={112}
                  className="h-28 w-28 object-contain"
                />
              </div>

              <div className="prodi-orbit absolute inset-[10%]">
                <div className="prodi-counter-orbit-centered absolute left-1/2 top-0 flex flex-col items-center gap-2 text-center">
                  <span className="flex h-20 w-20 items-center justify-center  text-green-700 ">
                    <Cpu size={34} />
                  </span>
                </div>
                <div className="prodi-counter-orbit absolute bottom-[8%] right-[-5%] flex flex-col items-center gap-2 text-center">
                  <span className="flex h-20 w-20 items-center justify-center  text-orange-600 ">
                    <Database size={34} />
                  </span>
                </div>
                <div className="prodi-counter-orbit absolute bottom-[8%] left-[-5%] flex flex-col items-center gap-2 text-center">
                  <span className="flex h-20 w-20 items-center justify-center  text-blue-600 ">
                    <Code2 size={34} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="pilih-prodi"
        className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-32 lg:px-10"
      >
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-blue-900">
              {t("Pilih fokusmu")}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {t("Tiga prodi, banyak kemungkinan")}
            </h2>
          </div>
          <p className="max-w-md text-base font-medium leading-7 text-slate-800 sm:text-lg">
            {t("Mulai dari perangkat dan jaringan, sistem untuk organisasi, hingga perangkat lunak dan komputasi.")}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {programs.map(({ Icon, iconClassName, ...program }) => (
            <Link
              key={program.name}
              href={program.href}
              className="group relative flex min-h-97.5 flex-col overflow-hidden rounded-3xl border border-slate-500/20 p-6 transition duration-300 hover:-translate-y-1 hover:border-slate-500/40 hover:shadow-xl sm:p-8"
            >
              <div className="relative flex items-start justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconClassName}`}
                >
                  <Icon size={26} strokeWidth={1.8} />
                </div>
                <span className="font-mono text-sm text-gray-700">
                  {program.number}
                </span>
              </div>

              <div className="relative mt-10">
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  {t(program.name)}
                </h3>
                <p className="mt-4 text-base font-medium leading-7 text-slate-800">
                  {t(program.description)}
                </p>
              </div>

              <div className="relative mt-6 flex flex-wrap gap-2">
                {program.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-600/30 px-3 py-1.5 text-xs font-semibold text-slate-800 sm:text-sm"
                  >
                    {t(item)}
                  </span>
                ))}
              </div>

              <div className="relative mt-auto flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="text-sm font-bold text-slate-950 sm:text-base">
                  {t("Kenali program studi")}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-500/20 text-slate-700 transition group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10">
        <div className="flex flex-col gap-3 rounded-3xl border-2 border-slate-500/20 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <div>
            <h2 className="text-lg font-extrabold text-slate-950 sm:text-xl">
              {t("Masih ingin mengenal FTI?")}
            </h2>
            <p className="mt-1 text-base font-medium text-slate-800">
              {t("Lihat lebih dekat kehidupan belajar dan kegiatan mahasiswa.")}
            </p>
          </div>
          <Link
            href="/belajar-di-fti"
            className="inline-flex w-fit items-center gap-2 text-base font-bold text-gray-900 hover:text-gray-700"
          >
            {t("Belajar di FTI")} <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
