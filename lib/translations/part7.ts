import type { Locale } from "@/data/languages";

export type TranslationMap = Record<string, Record<Exclude<Locale, "id">, string>>;

export const translationsPart7: TranslationMap = {
  "Seminar Teknologi Informasi": {
    en: "Information Technology Seminar",
    ja: "情報技術セミナー",
  },
  "Seminar Teknologi Informasi 2026": {
    en: "Information Technology Seminar 2026",
    ja: "情報技術セミナー 2026",
  },
  "Rapat Koordinasi BEM FTI": {
    en: "FTI Student Executive Board Coordination Meeting",
    ja: "FTI学生自治会（BEM）連絡会議",
  },
  "Deadline Pengumpulan Proposal": {
    en: "Proposal Submission Deadline",
    ja: "プロポーザル提出締切",
  },
  "Kuliah Tamu Industri": {
    en: "Industry Guest Lecture",
    ja: "産業界ゲスト講義",
  },
};
