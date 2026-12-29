import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LanguageRuntime } from "@/components/LanguageRuntime";
import { homeDescription, homeTitle, siteOrigin } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: homeTitle, template: "%s | Mediationfirst" },
  description: homeDescription
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk">
      <body>
        <LanguageRuntime />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
