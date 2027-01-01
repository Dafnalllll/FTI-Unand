export type Locale = "id" | "en" | "ja";

export interface Language {
  code: Locale;
  name: string;
  native: string;
  flag: string;
}

export const languages: Language[] = [
  { code: "id", name: "Indonesian", native: "Indonesia", flag: "/flags/id.svg" },
  { code: "en", name: "English", native: "English", flag: "/flags/en.svg" },
  { code: "ja", name: "Japanese", native: "日本語", flag: "/flags/ja.svg" },
];
