import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LanguageRuntime } from "@/components/LanguageRuntime";

export const metadata: Metadata = {
  title: "Mediationfirst | Mediácia a mimosúdne riešenie sporov",
  description: "Profesionálna mediácia v Bratislave. Akreditované mediátorky s právnickou praxou Vám pomôžu riešiť rodinné, pracovné a obchodné spory mimosúdnou cestou."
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
