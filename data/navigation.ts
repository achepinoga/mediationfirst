type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };

export const navigation: NavLink[] = [
  { label: "O nás", href: "/o-nas" },
  { label: "Náš tím", href: "/nas-tim" },
  {
    label: "Mediácia",
    href: "/co-je-mediacia",
    children: [
      { label: "Čo je mediácia?", href: "/co-je-mediacia" },
      { label: "Spory riešené mediáciou", href: "/spory-riesene-mediaciou" },
      { label: "Ako prebieha mediácia", href: "/ako-prebieha-mediacia" },
      { label: "Mediačné služby", href: "/mediacne-sluzby" },
      { label: "Rodinná mediácia", href: "/rodinna-mediacia" },
      { label: "Výhody mediácie", href: "/vyhody-mediacie" },
      { label: "Právne účinky mediácie", href: "/pravne-ucinky-mediacie" },
      { label: "Vrátenie súdnych poplatkov", href: "/vratenie-sudnych-poplatkov" }
    ]
  },
  { label: "Facilitácia", href: "/facilitacia" },
  {
    label: "Služby pre firmy",
    href: "/sluzby-pre-firmy",
    children: [
      { label: "Pracovná mediácia", href: "/pracovna-mediacia" },
      { label: "Facilitácia pracovných tímov a rokovaní", href: "/facilitacia" },
      { label: "Kolektívne pracovné spory a vyjednávanie", href: "/kolektivne-pracovne-spory" },
      { label: "Obchodná mediácia", href: "/obchodna-mediacia" },
      { label: "Prevencia a riešenie konfliktov na pracovisku", href: "/prevencia-konfliktov-na-pracovisku" }
    ]
  },
  { label: "Cenník", href: "/cennik" },
  { label: "Články", href: "/clanky" },
  { label: "Kontakt", href: "/kontakt" }
];
