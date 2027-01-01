import { metadata } from "@/lib/metadata";

export { metadata };
import {
  Newsreader,
  Noto_Sans_JP,
  Plus_Jakarta_Sans,
} from "next/font/google";

import SplashProvider from "@/components/splashprovider";
import LayoutContent from "@/components/layouts/LayoutContent";
import { LanguageProvider } from "@/lib/i18n";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700"],
});

const editorialSerif = Newsreader({
  subsets: ["latin"],
  variable: "--font-editorial-serif",
  weight: ["400", "500", "600", "700"],
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-jp",
  weight: ["400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${editorialSerif.variable} ${notoSansJp.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <SplashProvider>
            <LayoutContent>{children}</LayoutContent>
          </SplashProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
