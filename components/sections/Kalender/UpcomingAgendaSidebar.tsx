"use client";

import { ArrowRight } from "lucide-react";
import { upcomingEvents } from "@/data/kalender";
import { useLanguage } from "@/lib/i18n";

export default function UpcomingAgendaSidebar() {
  const { t } = useLanguage();

  return (
    <aside
      className="min-w-0 border-t-2 border-[#111111] pb-9 pt-6 md:border-l-2 md:border-t-0 md:pb-10 md:pl-6 md:pt-8"
      id="agenda-lengkap"
    >
      <h2 className="mb-5 text-[42px] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#050505] md:mb-6 md:text-[clamp(36px,4vw,54px)]">
        {t("AGENDA")}
        <br />
        {t("MENDATANG")}
      </h2>

      <div className="border-t border-[#888888]">
        {upcomingEvents.map((event) => (
          <a
            className="group grid min-h-[76px] grid-cols-[48px_10px_minmax(0,1fr)_18px] items-center gap-2.5 border-b border-[#bdbdbd] text-[#111111] no-underline md:min-h-[81px]"
            href="#kalender"
            key={`${event.day}-${event.month}`}
          >
            <span className="flex flex-col">
              <strong className="text-[34px] font-semibold leading-[0.95] tracking-[-0.07em]">
                {event.day}
              </strong>
              <span className="mt-0.5 text-sm font-semibold">
                {t(event.month)}
              </span>
            </span>
            <i
              className="inline-block h-2.5 w-2.5 shrink-0"
              style={{ backgroundColor: event.color }}
            />
            <span className="text-[13px] font-semibold leading-snug">
              {t(event.title)}
            </span>
            <ArrowRight
              size={18}
              className="transition-transform duration-150 group-hover:translate-x-1"
            />
          </a>
        ))}
      </div>

      <a
        className="mt-6 flex min-h-[43px] items-center justify-between bg-[#111111] px-3.5 text-[13px] font-semibold text-white no-underline transition-colors duration-150 hover:bg-[#333333]"
        href="#agenda-lengkap"
      >
        {t("Lihat Semua Agenda")} <ArrowRight size={17} />
      </a>

      <p className="mt-4 max-w-[230px] text-[11px] leading-relaxed text-[#555555]">
        {t("Informasi kegiatan akademik dan kemahasiswaan FTI UNAND.")}
      </p>
    </aside>
  );
}
