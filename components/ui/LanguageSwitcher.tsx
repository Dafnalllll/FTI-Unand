"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Globe, Check, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { languages } from "@/data/languages";
import { useLanguage } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Close dropdown on outside click
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelectLanguage = (languageCode: string) => {
    const language = languages.find((item) => item.code === languageCode);
    if (!language) return;
    setLocale(language.code);
    setIsOpen(false);
  };

  const activeLanguage =
    languages.find((l) => l.code === locale) || languages[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          flex items-center gap-2 px-3 py-2
          rounded-xl bg-white/10 hover:bg-white/20
          border border-white/20 text-white text-sm font-medium
          transition-all duration-200 shadow-sm
          focus:outline-none focus:ring-2 focus:ring-white/40
          cursor-pointer
        "
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label={t("Pilih Bahasa / Language Selector")}
      >
        <Globe size={16} className="text-white/80 shrink-0" />
        <Image
          src={activeLanguage.flag}
          alt=""
          aria-hidden="true"
          width={24}
          height={16}
          className="hidden sm:inline-block h-4 w-6 rounded-sm object-cover shadow-sm"
        />
        <span className="uppercase text-xs font-semibold tracking-wider">
          {activeLanguage.code}
        </span>
        <ChevronDown
          size={14}
          className={`text-white/70 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="
              absolute right-0 mt-2 w-56
              rounded-2xl bg-gray-800/95 backdrop-blur-md
              border border-white/15 shadow-2xl
              overflow-hidden z-50 py-1.5
            "
          >
            <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/40 border-b border-white/10 mb-1 sticky top-0 bg-gray-900/90 backdrop-blur-sm z-10">
              {t("Pilih Bahasa / Language")}
            </div>
            <div className="max-h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
              {languages.map((lang) => {
                const isSelected = lang.code === locale;
                return (
                  <button
                    key={lang.code}
                    onClick={() => handleSelectLanguage(lang.code)}
                    className={`
                      w-full flex items-center justify-between px-3.5 py-2.5
                      text-sm text-left transition-colors duration-150 cursor-pointer
                      ${
                        isSelected
                          ? "bg-white/15 text-white font-semibold"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }
                    `}
                  >
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={lang.flag}
                        alt=""
                        aria-hidden="true"
                        width={28}
                        height={20}
                        className="h-5 w-7 rounded-sm object-cover shadow-sm"
                      />
                      <div className="flex flex-col">
                        <span>{lang.native}</span>
                        <span className="text-[10px] text-white/50">
                          {lang.name}
                        </span>
                      </div>
                    </div>
                    {isSelected && <Check size={14} className="text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
