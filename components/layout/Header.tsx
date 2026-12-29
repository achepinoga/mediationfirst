"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Logo } from "@/components/layout/Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    setExpanded([]);
  };

  return (
    <header className={cn(
      "sticky top-0 z-50 border-b border-green-deep/10 transition-colors duration-300",
      scrolled ? "bg-ivory shadow-sm" : "bg-ivory/92 backdrop-blur"
    )}>
      <div className="mx-auto flex min-h-20 max-w-[1500px] flex-wrap items-center justify-between gap-x-4 px-5 py-3 sm:px-6 lg:px-8">
        <div className="min-w-0 max-w-[calc(100vw-100px)] shrink-0 [&_img]:max-w-full"><Logo /></div>
        <nav className="order-last hidden w-full items-center justify-center gap-1 xl:flex 2xl:order-none 2xl:w-auto" aria-label="Hlavná navigácia">
          {navigation.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className="focus-ring inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold text-green-forest hover:bg-beige"
              >
                {item.label}
                {item.children ? <ChevronDown aria-hidden className="h-4 w-4 shrink-0 text-gold-muted" /> : null}
              </Link>
              {item.children ? (
                <div className="invisible absolute left-0 top-full z-50 w-80 rounded-2xl border border-green-deep/10 bg-white p-2 opacity-0 shadow-line transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="focus-ring block rounded-xl px-4 py-3 text-sm font-semibold leading-snug text-charcoal hover:bg-beige"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <LanguageSwitcher />
          <Link
            href={site.legalUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring whitespace-nowrap rounded-xl px-2 py-2 text-sm font-semibold text-green-forest hover:bg-beige"
          >
            Právne služby
          </Link>
          <Button href="/kontakt" className="whitespace-nowrap">Napíšte nám</Button>
        </div>
        <button
          type="button"
          className="focus-ring rounded-xl border border-green-deep/15 bg-white p-2 text-green-forest xl:hidden"
          onClick={() => open ? closeMenu() : setOpen(true)}
          aria-label={open ? "Zatvoriť menu" : "Otvoriť menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div id="mobile-navigation" className={cn("max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-green-deep/10 bg-ivory xl:hidden", !open && "hidden")}>
        <nav className="mx-auto grid max-w-7xl gap-1 px-5 py-5 sm:px-6" aria-label="Mobilná navigácia">
          {navigation.map((item, index) => {
            const isExpanded = expanded.includes(item.href);
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="focus-ring block flex-1 rounded-xl px-3 py-3 font-semibold text-green-forest hover:bg-white"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <button
                      type="button"
                      aria-label={item.label + " – podmenu"}
                      aria-expanded={isExpanded}
                      aria-controls={"mobile-submenu-" + index}
                      className="focus-ring rounded-lg px-3 py-3 text-green-forest hover:bg-white"
                      onClick={() => setExpanded(current => isExpanded ? current.filter(href => href !== item.href) : [...current, item.href])}
                    >
                      <ChevronDown aria-hidden className={cn("h-5 w-5 transition-transform", isExpanded && "rotate-180")} />
                    </button>
                  ) : null}
                </div>
                {item.children ? (
                  <div id={"mobile-submenu-" + index} className={cn("ml-3 border-l border-gold-muted/35 pl-3", !isExpanded && "hidden")}>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={closeMenu}
                        className="focus-ring block rounded-xl px-3 py-2 text-sm font-semibold leading-snug text-muted hover:bg-white hover:text-green-forest"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-green-deep/10 pt-4">
            <LanguageSwitcher />
            <Button href="/kontakt">Napíšte nám</Button>
            <Button href={site.legalUrl} variant="secondary">Právne služby</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
