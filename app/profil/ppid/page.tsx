// app/profil/ppid/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  Briefcase,
  HelpCircle,
  PhoneCall,
  ArrowRight,
  Download,
  MapPin,
  Mail,
  Clock,
  Sparkles,
} from "lucide-react";
import FilterPills, { FilterTransition } from "@/components/ui/FilterPills";
import SectionTitle from "@/components/ui/SectionTitle";
import ProfilPPID from "@/components/sections/PPID/Profil";
import TugasDanFungsiPPID from "@/components/sections/PPID/TugasdanFungsi";
import { ppidProsedur, ppidKontak } from "@/data/ppid";
import { useLanguage } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
type PPIDTabId = "profil" | "tugas" | "prosedur" | "kontak";

export default function PPIDPage() {
  const [activeTab, setActiveTab] = useState<PPIDTabId>("profil");
  const { t } = useLanguage();

  return (
    <div className="min-h-screen overflow-hidden bg-transparent py-20 md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,rgba(37,99,235,0.08),transparent_45%),radial-gradient(ellipse_at_15%_80%,rgba(99,102,241,0.06),transparent_45%)]" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Section Title (Unchanged component) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <SectionTitle
            badge="PPID FTI UNAND"
            title={t("Pejabat Pengelola Informasi dan Dokumentasi")}
            subtitle={t(
              "Pusat layanan keterbukaan informasi publik, transparansi, dan dokumentasi resmi Fakultas Teknologi Informasi Universitas Andalas.",
            )}
          />
        </motion.div>

        {/* Bento Navigation Tabs */}
        <div className="mt-12 flex justify-center">
          <FilterPills
            options={[
              {
                value: "profil" as PPIDTabId,
                label: t("Profil & Dasar Hukum"),
                icon: ShieldCheck,
              },
              {
                value: "tugas" as PPIDTabId,
                label: t("Tugas & Fungsi"),
                icon: Briefcase,
              },
              {
                value: "prosedur" as PPIDTabId,
                label: t("Prosedur Permohonan"),
                icon: HelpCircle,
              },
              {
                value: "kontak" as PPIDTabId,
                label: t("Layanan & Kontak"),
                icon: PhoneCall,
              },
            ]}
            value={activeTab}
            onChange={setActiveTab}
            variant="card"
            size="lg"
            role="tablist"
            ariaLabel={t("Navigasi PPID")}
            className="justify-center"
            itemClassName="px-6 py-3.5 text-sm font-bold gap-2.5"
          />
        </div>

        {/* Tab Content */}
        <div className="mt-16">
          <FilterTransition transitionKey={activeTab}>
            {activeTab === "profil" && <ProfilPPID />}

            {activeTab === "tugas" && <TugasDanFungsiPPID />}

            {activeTab === "prosedur" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div className="relative overflow-hidden rounded-3x p-8 ">
                <div className="absolute -right-16 -top-16 h-60 w-60 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex h-14 w-14 items-center justify-center text-white "></div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full  px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-700 mb-1 ">
                      {t("Alur Layanan Informasi")}
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      {t("Prosedur Permohonan Informasi Publik")}
                    </h3>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {ppidProsedur.map((item, index) => (
                    <div
                      key={index}
                      className="relative rounded-2xl  p-6  flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex h-10 w-10 items-center justify-center  text-gray-700 font-bold text-sm ">
                          {item.step}
                        </div>
                        <h4 className="mt-5 text-base font-bold text-slate-900">
                          {t(item.title)}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {t(item.description)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-slate-900 text-white p-6 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="text-base font-bold">
                      {t("Butuh formulir permohonan informasi tertulis?")}
                    </h4>
                    <p className="text-xs text-slate-300 mt-1">
                      {t(
                        "Unduh formulir permohonan informasi publik FTI Unand dalam format PDF.",
                      )}
                    </p>
                  </div>
                  <a
                    href="/berkas"
                    className="flex cursor-pointer items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-slate-900 shadow-md hover:bg-slate-100 transition shrink-0"
                  >
                    <Download size={16} />
                    <span>{t("Unduh Formulir")}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "kontak" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {/* Kontak Detail */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-xl backdrop-blur-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
                      <PhoneCall size={26} />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        {t("Hubungi Kami")}
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-900">
                        {t("Kontak & Layanan PPID")}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                      <MapPin
                        size={18}
                        className="mt-0.5 text-blue-600 shrink-0"
                      />
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {t("Alamat")}
                        </h4>
                        <p className="text-xs font-medium text-slate-700 mt-0.5">
                          {t(ppidKontak.alamat)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                      <Mail
                        size={18}
                        className="mt-0.5 text-blue-600 shrink-0"
                      />
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {t("Email Resmi")}
                        </h4>
                        <p className="text-xs font-medium text-slate-700 mt-0.5">
                          {ppidKontak.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                      <PhoneCall
                        size={18}
                        className="mt-0.5 text-blue-600 shrink-0"
                      />
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {t("Telepon")}
                        </h4>
                        <p className="text-xs font-medium text-slate-700 mt-0.5">
                          {ppidKontak.telepon}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                      <Clock
                        size={18}
                        className="mt-0.5 text-blue-600 shrink-0"
                      />
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {t("Jam Layanan")}
                        </h4>
                        <p className="text-xs font-medium text-slate-700 mt-0.5">
                          {t(ppidKontak.jamKerja)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action / Online Service */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-xl backdrop-blur-xl flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-700 mb-4 border border-blue-100">
                    <Sparkles size={12} />
                    {t("Layanan Online")}
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                    {t("Ajukan Permohonan Informasi")}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {t(
                      "Punya pertanyaan atau butuh dokumen informasi publik resmi dari Fakultas Teknologi Informasi Universitas Andalas? Anda dapat mengajukan permohonan secara langsung melalui layanan berkas atau menghubungi kontak resmi kami.",
                    )}
                  </p>
                </div>

                <div className="space-y-3 mt-8">
                  <a
                    href="/kontak"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-xs font-bold text-white shadow-lg hover:bg-slate-800 transition"
                  >
                    <span>{t("Hubungi Kontak Utama")}</span>
                    <ArrowRight size={16} />
                  </a>
                  <a
                    href="/berkas"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition"
                  >
                    <FileText size={16} />
                    <span>{t("Lihat Pusat Berkas & Dokumen")}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
          </FilterTransition>
        </div>
      </div>
    </div>
  );
}
