"use client";

import Image from "next/image";
import { useState } from "react";

import FooterNavItem from "./FooterNavItem";
import FooterSocial from "./FooterSocial";
import FooterPattern from "./FooterPattern";

import { Mail, Phone, MapPin } from "lucide-react";

import { navigation } from "@/data/navigation";
import { useLanguage } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLanguage();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <footer className="relative bg-gray-700 text-white">
      {/* Background Pattern Wrapper (clipped without clipping footer drop-ups) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <FooterPattern />
        <div
          className="
            absolute inset-0 opacity-[0.03]
            bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)]
            bg-size-[32px_32px]
          "
        />
      </div>

      {/* Decorative Top Accent */}
      <div className="relative h-1 bg-linear-to-r from-gray-500 via-gray-400 to-gray-500" />

      {/* Main Footer */}
      <div className="relative container mx-auto px-4 py-7 sm:px-6 sm:py-8 lg:py-9">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Logo & Description */}
          <div className="lg:col-span-3">
            <div className="mb-3 flex items-center gap-3">
              <Image
                src="/icons/Logo FTI 2.webp"
                alt={t("FTI Unand")}
                width={72}
                height={72}
                className="h-14 w-14 object-contain lg:h-16 lg:w-16"
              />
            </div>

            <p className="hidden max-w-xs text-xs leading-relaxed text-slate-300/90 sm:block">
              {t(
                "Menjadi fakultas unggul dalam pengembangan teknologi informasi yang inovatif, berkarakter, dan berdaya saing global.",
              )}
            </p>

            {/* Social Links */}
            <div className="mt-4 flex gap-2.5">
              <FooterSocial
                href="https://www.instagram.com/ftiunand.official/"
                icon={
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                }
              />
              <FooterSocial
                href="https://youtube.com/@ftiunand"
                icon={
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                }
              />
              <FooterSocial
                href="https://x.com/ftiunand"
                icon={
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                }
              />
            </div>
          </div>

          {/* Navigation (Compact 2-Column Grid with Smooth Downward Accordion) */}
          <div className="hidden lg:col-span-3 lg:block">
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-widest text-gray-300">
              {t("Navigasi")}
            </h4>

            <div className="grid grid-cols-2 items-start gap-x-4 gap-y-2.5">
              {navigation.map((item) => (
                <FooterNavItem
                  key={item.label}
                  {...item}
                  isOpen={openMenu === item.label}
                  onToggle={() =>
                    setOpenMenu((prev) =>
                      prev === item.label ? null : item.label,
                    )
                  }
                />
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-300 sm:mb-3.5">
              <span className="sm:hidden">{t("Kontak")}</span>
              <span className="hidden sm:inline">{t("Kontak Kami")}</span>
            </h4>

            <div className="space-y-2.5">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=sekretariat@it.unand.ac.id"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 text-xs text-slate-300 transition-colors duration-300 hover:text-white"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-gray-400/30 group-hover:bg-gray-500/10">
                  <Mail size={13} className="text-gray-300" />
                </span>
                <span className="truncate">sekretariat@it.unand.ac.id</span>
              </a>

              <a
                href="https://wa.me/6281267426133?text=Halo%20FTI%20Universitas%20Andalas"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 text-xs text-slate-300 transition-colors duration-300 hover:text-white"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-gray-400/30 group-hover:bg-gray-500/10">
                  <Phone size={13} className="text-gray-300" />
                </span>
                <span>+62 812-6742-6133</span>
              </a>

              <a
                href="https://maps.google.com/maps?q=Fakultas+Teknologi+Informasi+Universitas+Andalas"
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden items-start gap-2.5 text-xs text-slate-300 transition-colors duration-300 hover:text-white lg:flex"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-gray-400/30 group-hover:bg-gray-500/10">
                  <MapPin size={13} className="text-gray-300" />
                </span>
                <span className="leading-snug">
                  {t("Kampus Unand Limau Manis")},
                  <br />
                  {t("Padang, Sumatera Barat")}
                </span>
              </a>
            </div>
          </div>

          {/* Maps (Compact) */}
          <div className="hidden lg:col-span-3 lg:block">
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-widest text-gray-300">
              {t("Lokasi Kami")}
            </h4>

            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/4 shadow-[0_8px_28px_rgba(0,0,0,0.22)] backdrop-blur-sm transition-all duration-500 hover:border-gray-300/25">
              <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-black/20 via-transparent to-transparent" />
              <iframe
                title={t("FTI Unand")}
                width="100%"
                height="144"
                loading="lazy"
                src="https://maps.google.com/maps?q=Fakultas%20Teknologi%20Informasi%20Universitas%20Andalas&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-36 w-full grayscale-10 brightness-95 transition-all duration-500 group-hover:brightness-100"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Unified Compact Bottom Bar (Copyright + Branding) */}
      <div className="relative border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-3.5 text-center sm:px-6 md:flex-row md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-400 md:justify-start">
            <p>
              {t(
                "© 2026 Fakultas Teknologi Informasi Universitas Andalas. All Rights Reserved.",
              )}
            </p>
            <span className="hidden text-white/25 sm:inline">•</span>
            <span className="hidden sm:inline">
              {t("Made by")} FTI Unand
            </span>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            <Image
              src="/icons/Kedjajaanbangsa.webp"
              alt={t("Kedjajaan Bangsa")}
              width={110}
              height={36}
              className="h-7 w-auto object-contain opacity-90"
            />
            <Image
              src="/icons/RISTEKDIKTI.webp"
              alt={t("Ristekdikti")}
              width={64}
              height={36}
              className="h-7 w-auto object-contain opacity-90"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
