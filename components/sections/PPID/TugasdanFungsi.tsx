// components/sections/PPID/TugasdanFungsi.tsx
"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
} from "lucide-react";
import { ppidTugasDanFungsi, jenisInformasiPublik } from "@/data/ppid";
import { useLanguage } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TugasDanFungsiPPID() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      {/* Bento Item 1: Tugas & Fungsi Utama (Span Full) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative overflow-hidden  p-8 "
      >
        <div className="absolute -right-16 -top-16 h-60 w-60 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="flex items-center gap-4 mb-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-700 text-white ">
            <Briefcase size={28} />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5  px-3 py-0.5 text-xs font-bold uppercase tracking-wider  mb-1 ">
              {t("Tanggung Jawab Utama")}
            </div>
            <h3 className="text-2xl font-extrabold text-gray-700">
              {t("Tugas & Fungsi PPID")}
            </h3>
          </div>
        </div>

        <p className="text-base leading-relaxed text-gray-700 mb-8">
          {t(ppidTugasDanFungsi.tugas)}
        </p>

        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-4">
          {t("Fungsi Utama Layanan:")}
        </h4>
        <div className="grid gap-4 md:grid-cols-2">
          {ppidTugasDanFungsi.fungsi.map((fungsi, index) => (
            <div
              key={index}
              className="flex items-start gap-3  p-4 "
            >
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-green-700"
              />
              <span className="text-sm font-semibold leading-relaxed text-gray-700">
                {t(fungsi)}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bento Grid 3 Cols: Jenis Informasi Publik */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {jenisInformasiPublik.map((item, index) => {
          const IconComponent =
            item.icon === "Clock"
              ? Clock
              : item.icon === "AlertTriangle"
                ? AlertTriangle
                : FileText;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
              className="relative overflow-hidden  p-8  flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl  bg-gray-700 text-white  mb-6">
                  <IconComponent size={22} />
                </div>
                <h4 className="text-lg font-bold text-gray-700 mb-3">
                  {t(item.title)}
                </h4>
                <p className="text-sm leading-relaxed text-gray-600">
                  {t(item.description)}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
