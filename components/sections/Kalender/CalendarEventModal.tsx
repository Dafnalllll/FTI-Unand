"use client";

import Image from "next/image";
import Modal from "@/components/ui/Modal";
import { categories, type CalendarEvent } from "@/data/kalender";
import { useLanguage } from "@/lib/i18n";

interface CalendarEventModalProps {
  event: CalendarEvent | null;
  monthLabel: string;
  year: number;
  onClose: () => void;
}

export default function CalendarEventModal({
  event: selectedEvent,
  monthLabel,
  year,
  onClose,
}: CalendarEventModalProps) {
  const { t } = useLanguage();

  return (
    <Modal
      isOpen={Boolean(selectedEvent)}
      onClose={onClose}
      size="lg"
      ariaLabel={selectedEvent ? t(selectedEvent.title) : undefined}
      headerMeta={
        selectedEvent && (
          <span className="flex flex-wrap items-center gap-2">
            <span>{t(selectedEvent.category)}</span>
            <span className="text-white/35">{"//"}</span>
            <span className="capitalize">
              {String(selectedEvent.day).padStart(2, "0")} {monthLabel} {year}
            </span>
          </span>
        )
      }
    >
      {selectedEvent && (
        <div className="grid md:grid-cols-[1.05fr_0.95fr]">
          <div className="relative h-64 w-full border-b border-white/15 md:h-auto md:min-h-[380px] md:border-b-0 md:border-r">
            <Image
              src={selectedEvent.image}
              alt={t(selectedEvent.title)}
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <span className="inline-flex w-fit items-center gap-2 border border-white/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/90">
              <i
                className={`inline-block h-2 w-2 ${
                  selectedEvent.category === "Seminar / Workshop"
                    ? "border border-white/60"
                    : ""
                }`}
                style={{
                  backgroundColor: categories.find(
                    (category) => category.label === selectedEvent.category,
                  )?.color,
                }}
              />
              {t(selectedEvent.category)}
            </span>
            <h3 className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
              {t(selectedEvent.title)}
            </h3>
            <div className="my-5 h-px w-full bg-white/20" />
            <p className="text-sm leading-7 text-white/80">
              {t("Informasi kegiatan akademik dan kemahasiswaan FTI UNAND.")}
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
}
