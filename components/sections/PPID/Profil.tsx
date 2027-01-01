// components/sections/PPID/Profil.tsx
"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  BookOpen,
  Eye,
  Target,
  CheckCircle2,
} from "lucide-react";
import { ppidProfile } from "@/data/ppid";
import { useLanguage } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ProfilPPID() {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Bento Item 1: Main Hero Box (Span 2) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="md:col-span-2 relative overflow-hidden  p-8  flex flex-col justify-between"
      >
        <div className="absolute -right-16 -top-16 h-60 w-60  pointer-events-none" />
        <div>
          <div className="inline-flex items-center gap-2  px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gray-700 mb-4 ">
            {t("Transparansi Informasi Publik")}
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-gray-700 tracking-tight">
            {t("Tentang PPID FTI Unand")}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            {t(
              "Pejabat Pengelola Informasi dan Dokumentasi (PPID) Fakultas Teknologi Informasi Universitas Andalas bertanggung jawab atas penyimpanan, pendokumentasian, penyediaan, dan pelayanan informasi publik demi mewujudkan tata kelola fakultas yang transparan dan akuntabel.",
            )}
          </p>
        </div>

        <div className="mt-8 pt-6  flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-600 text-white ">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-700">
                {t("Resmi & Terpercaya")}
              </h4>
              <p className="text-xs text-gray-700">
                {t("Sesuai UU KIP No. 14 / 2008")}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bento Item 2: Visi Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        className="relative overflow-hidden  text-white p-8  flex flex-col justify-between"
      >
        <div>
          <div className="inline-flex items-center gap-2  px-3.5 py-1 text-sm font-bold uppercase tracking-wider text-gray-700  mb-4">
            <Eye size={14} />
            {t("Visi PPID")}
          </div>
          <p className="text-base font-semibold leading-relaxed text-gray-700">
            &ldquo;{t(ppidProfile.vision)}&rdquo;
          </p>
        </div>
      </motion.div>

      {/* Bento Item 3: Misi Box (Span 2) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
        className="md:col-span-2 relative overflow-hidden p-8 "
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 text-sm font-bold uppercase tracking-wider text-gray-700 mb-4 ">
          <Target size={14} />
          {t("Misi PPID")}
        </div>
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          {t("Komitmen Pelayanan Kami")}
        </h4>
        <div className="grid gap-3 sm:grid-cols-2">
          {ppidProfile.mission.map((misi, i) => (
            <div key={i} className="flex items-start gap-3  p-4 ">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center  text-gray-700 text-sm font-bold">
                {i + 1}
              </span>
              <p className="text-sm font-medium leading-relaxed text-slate-700">
                {t(misi)}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bento Item 4: Dasar Hukum Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
        className="relative overflow-hidden p-8  flex flex-col justify-between"
      >
        <div>
          <div className="inline-flex items-center gap-2  px-4.5 py-1 text-sm font-bold uppercase tracking-wider text-gray-700 mb-4 ">
            <BookOpen size={14} />
            {t("Dasar Hukum")}
          </div>
          <ul className="space-y-5.5">
            {ppidProfile.lawBasis.map((law, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm font-medium text-gray-700"
              >
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-green-600"
                />
                <span>{t(law)}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
