import type { Metadata } from "next";

export const siteOrigin = "https://www.mediationfirst.sk";
export const homeTitle = "Mediationfirst | Mediácia Bratislava a facilitácia";
export const homeDescription = "Profesionálna mediácia, pracovná mediácia, facilitácia a riešenie firemných konfliktov. Akreditované mediátorky s právnickou praxou. Služby v slovenčine a angličtine.";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path }
  };
}
