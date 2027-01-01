"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  List,
} from "lucide-react";
import CalendarEventModal from "@/components/sections/Kalender/CalendarEventModal";
import UpcomingAgendaSidebar from "@/components/sections/Kalender/UpcomingAgendaSidebar";
import FilterPills from "@/components/ui/FilterPills";
import SectionTitle from "@/components/ui/SectionTitle";
import {
  categories,
  eventsByMonth,
  getMonthKey,
  noEvents,
  type CalendarEvent,
  type Category,
} from "@/data/kalender";
import { useLanguage } from "@/lib/i18n";

export default function CalendarPage() {
  const { locale, t } = useLanguage();
  const [view, setView] = useState<"calendar" | "list">("calendar");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [activeMonth, setActiveMonth] = useState(() => new Date(2026, 11, 1));
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    null,
  );

  const dateLocale =
    locale === "en" ? "en-US" : locale === "ja" ? "ja-JP" : "id-ID";
  const monthKey = getMonthKey(activeMonth);
  const monthEvents = eventsByMonth[monthKey] ?? noEvents;
  const monthLabel = activeMonth.toLocaleDateString(dateLocale, {
    month: "long",
  });
  const year = activeMonth.getFullYear();
  const firstWeekday =
    (new Date(year, activeMonth.getMonth(), 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, activeMonth.getMonth() + 1, 0).getDate();
  const calendarDays = Array.from(
    { length: firstWeekday + daysInMonth },
    (_, index) => (index < firstWeekday ? null : index - firstWeekday + 1),
  );
  const visibleEvents = useMemo(
    () =>
      monthEvents.filter(
        (event) => !selectedCategory || event.category === selectedCategory,
      ),
    [monthEvents, selectedCategory],
  );
  const visibleEventDays = new Set(visibleEvents.map((event) => event.day));

  return (
    <div className="min-h-screen bg-transparent pb-16 text-[#111111] [font-family:var(--font-jakarta),Arial,sans-serif]">
      <div className="mx-auto max-w-7xl px-5 pt-32 lg:px-8">
        <SectionTitle
          badge="Akademik"
          title="Kalender"
          subtitle="Informasi jadwal kegiatan akademik, fakultas, organisasi mahasiswa, seminar, dan agenda FTI UNAND."
        />
      </div>

      <main className="mx-auto flex max-w-[1600px] flex-col px-[5%] md:grid md:grid-cols-[minmax(0,2.5fr)_minmax(235px,1fr)] md:px-[3%] lg:grid-cols-[minmax(0,3fr)_minmax(255px,0.93fr)] lg:px-[4.1%]">
        <section
          className="min-w-0 pb-8 pt-4 md:pb-12 md:pr-[3%] md:pt-5 lg:pr-[4.2%]"
          id="kalender"
        >
          {/* Toolbar: Kategori (kiri) + Tampilan (kanan) */}
          <div className="flex flex-col gap-4 border-b border-[#111111]/25 pb-4 pt-1 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-bold uppercase tracking-[0.1em] text-[#111111]">
                {t("Kategori")}:
              </span>
              <FilterPills
                options={categories.map((category) => ({
                  value: category.label,
                  label: t(category.label),
                  dotColor: category.color,
                  dotBorder: category.label === "Seminar / Workshop",
                }))}
                value={selectedCategory}
                onChange={(label) =>
                  setSelectedCategory((prev) => (prev === label ? null : label))
                }
                variant="editorial"
                size="sm"
                ariaLabel={t("Kategori")}
                className="gap-2"
                itemClassName="px-2.5 py-1.5 text-[11px] font-semibold leading-none gap-2"
                inactiveClassName="border-[#111111]/25 bg-white/20 text-[#111111] hover:border-[#111111]"
                indicatorClassName="bg-[#111111]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 xl:shrink-0">
              <FilterPills
                options={[
                  {
                    value: "calendar" as const,
                    label: t("Kalender"),
                    icon: Grid2X2,
                  },
                  { value: "list" as const, label: t("Daftar"), icon: List },
                ]}
                value={view}
                onChange={setView}
                variant="segmented"
                size="sm"
                ariaLabel={t("Tampilan kalender")}
                itemClassName="px-3 py-1.5 text-xs font-semibold"
              />
            </div>
          </div>

          {/* Month Heading & Navigation */}
          <div className="my-3.5 flex items-center justify-between">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${monthKey}-${locale}`}
                className="flex items-baseline gap-3 capitalize"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <h2 className="text-[clamp(35px,4vw,48px)] font-medium leading-none tracking-[-0.055em]">
                  {monthLabel}
                </h2>
                <span className="text-[13px] text-[#555555]">{year}</span>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-1.5" aria-label={t("Navigasi bulan")}>
              <button
                type="button"
                aria-label={t("Bulan sebelumnya")}
                onClick={() =>
                  setActiveMonth(
                    (month) =>
                      new Date(month.getFullYear(), month.getMonth() - 1, 1),
                  )
                }
                className="grid h-[34px] w-[34px] cursor-pointer place-items-center border border-[#111111]/30 bg-transparent text-[#111111] transition-colors duration-150 hover:bg-[#111111] hover:text-white"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label={t("Bulan berikutnya")}
                onClick={() =>
                  setActiveMonth(
                    (month) =>
                      new Date(month.getFullYear(), month.getMonth() + 1, 1),
                  )
                }
                className="grid h-[34px] w-[34px] cursor-pointer place-items-center border border-[#111111]/30 bg-transparent text-[#111111] transition-colors duration-150 hover:bg-[#111111] hover:text-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Calendar / List Content */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${monthKey}-${view}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              {view === "calendar" ? (
                <div
                  className="grid grid-cols-2 border-l border-t border-[#111111]/30 sm:grid-cols-3 md:grid-cols-7"
                  aria-label={`${t("Kalender kegiatan")} ${monthLabel} ${year}`}
                >
                  {calendarDays.map((day, index) => {
                    const event = day
                      ? monthEvents.find((item) => item.day === day)
                      : undefined;
                    const shouldShowEvent =
                      event && visibleEventDays.has(event.day);

                    return (
                      <div
                        className="min-h-[103px] min-w-0 border-b border-r border-[#111111]/30 p-2 md:min-h-[119px] md:p-2.5"
                        key={day ?? `blank-${index}`}
                      >
                        {day && (
                          <>
                            <div className="mb-1.5 flex items-center justify-between">
                              <span className="text-[11px] font-medium text-[#333333]">
                                {day}
                              </span>
                              {event && (
                                <i
                                  className={`inline-block h-[9px] w-[9px] shrink-0 ${
                                    event.category === "Seminar / Workshop"
                                      ? "border border-[#777777]"
                                      : ""
                                  }`}
                                  style={{
                                    backgroundColor: categories.find(
                                      (category) =>
                                        category.label === event.category,
                                    )?.color,
                                  }}
                                />
                              )}
                            </div>
                            {shouldShowEvent && (
                              <button
                                type="button"
                                onClick={() => setSelectedEvent(event)}
                                className="group flex w-full cursor-pointer flex-col gap-1.5 text-left text-[10px] font-semibold leading-snug text-[#111111] md:text-[11px]"
                              >
                                <Image
                                  src={event.image}
                                  alt={t(event.title)}
                                  width={280}
                                  height={170}
                                  className="block h-[clamp(70px,22vw,130px)] w-full object-cover grayscale transition-all duration-200 group-hover:grayscale-[35%] md:h-[clamp(74px,9.2vw,132px)]"
                                />
                                <span>{t(event.title)}</span>
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="border-t border-[#d9d9d9]">
                  {visibleEvents.map((event) => (
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(event)}
                      className="grid min-h-[72px] w-full cursor-pointer grid-cols-[43px_74px_10px_minmax(0,1fr)_16px] items-center gap-2 border-b border-[#d9d9d9] text-left text-[#111111] transition-colors hover:bg-white/20 md:min-h-[78px] md:grid-cols-[48px_110px_10px_minmax(0,1fr)_18px] md:gap-3"
                      key={event.day}
                    >
                      <strong className="text-[26px] font-semibold tracking-[-0.06em] md:text-[30px]">
                        {String(event.day).padStart(2, "0")}
                      </strong>
                      <span className="text-[10px] text-[#555555] md:text-xs">
                        {monthLabel} {year}
                      </span>
                      <i
                        className={`inline-block h-2.5 w-2.5 shrink-0 ${
                          event.category === "Seminar / Workshop"
                            ? "border border-[#777777]"
                            : ""
                        }`}
                        style={{
                          backgroundColor: categories.find(
                            (category) => category.label === event.category,
                          )?.color,
                        }}
                      />
                      <span className="text-xs font-semibold md:text-sm">
                        {t(event.title)}
                      </span>
                      <ArrowRight size={17} />
                    </button>
                  ))}
                  {visibleEvents.length === 0 && (
                    <p className="py-6 text-sm text-[#555555]">
                      {t("Tidak ada kegiatan yang cocok.")}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        <UpcomingAgendaSidebar />
      </main>

      <CalendarEventModal
        event={selectedEvent}
        monthLabel={monthLabel}
        year={year}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
