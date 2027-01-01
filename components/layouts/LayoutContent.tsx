"use client";

import { usePathname } from "next/navigation";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";

interface LayoutContentProps {
  children: React.ReactNode;
}

export default function LayoutContent({ children }: LayoutContentProps) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  const hiddenFooterRoutes = ["/not-found"];

  const hideFooter = hiddenFooterRoutes.includes(pathname);

  return (
    <>
      <Navbar />

      <main className="flex-1">{children}</main>

      {!hideFooter && <Footer />}

      <ScrollToTop />
    </>
  );
}
